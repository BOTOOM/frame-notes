import { useEffect, useState } from "react";
import { type Note, sortNotes } from "./model";
import { NoteTooltip } from "./note-tooltip";
import { timelinePixelsPerSecond } from "./timeline-math";

interface TimelineGeometry {
  left: number;
  top: number;
  width: number;
  height: number;
  layerLeft: number;
  pixelsPerSecond: number;
}

interface TimelineOverlayProps {
  notes: Note[];
  activeNoteId: string | null;
  hoveredNoteId: string | null;
  playbackNoteId?: string | null;
}

interface TooltipState {
  noteId: string;
  x: number;
  y: number;
}

function noteAtTime(
  notes: Note[],
  time: number,
  pointTolerance: number,
  rangeTolerance: number,
): Note | null {
  let nearestPoint: Note | null = null;
  let nearestPointDistance = Infinity;
  for (const note of notes) {
    if (note.end !== null) continue;
    const distance = Math.abs(note.start - time);
    if (distance <= pointTolerance && distance < nearestPointDistance) {
      nearestPoint = note;
      nearestPointDistance = distance;
    }
  }
  if (nearestPoint) return nearestPoint;

  let innermostRange: Note | null = null;
  let innermostDuration = Infinity;
  for (const note of notes) {
    if (
      note.end === null ||
      time < note.start - rangeTolerance ||
      time > note.end + rangeTolerance
    ) {
      continue;
    }
    const duration = Math.max(0, note.end - note.start);
    if (duration < innermostDuration) {
      innermostRange = note;
      innermostDuration = duration;
    }
  }
  return innermostRange;
}

export function TimelineOverlay({
  notes,
  activeNoteId,
  hoveredNoteId,
  playbackNoteId = null,
}: TimelineOverlayProps) {
  const [geometry, setGeometry] = useState<TimelineGeometry | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  useEffect(() => {
    let viewport: HTMLElement | null = null;
    let layer: HTMLElement | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let styleObserver: MutationObserver | null = null;
    let replacementObserver: MutationObserver | null = null;
    let animationFrame = 0;

    const setGeometryIfChanged = (next: TimelineGeometry | null) => {
      setGeometry((previous) => {
        if (
          previous &&
          next &&
          previous.left === next.left &&
          previous.top === next.top &&
          previous.width === next.width &&
          previous.height === next.height &&
          previous.layerLeft === next.layerLeft &&
          previous.pixelsPerSecond === next.pixelsPerSecond
        ) {
          return previous;
        }
        return next;
      });
    };

    const measure = () => {
      if (animationFrame) return;
      animationFrame = requestAnimationFrame(() => {
        animationFrame = 0;
        const nextViewport = document.querySelector<HTMLElement>("[data-timeline-scroll-viewport]");
        const nextLayer =
          nextViewport?.querySelector<HTMLElement>("[data-timeline-time-layer]") ?? null;
        if (nextViewport !== viewport || nextLayer !== layer) {
          viewport?.removeEventListener("scroll", measure);
          resizeObserver?.disconnect();
          styleObserver?.disconnect();
          viewport = nextViewport;
          layer = nextLayer;
          if (viewport) {
            viewport.addEventListener("scroll", measure, { passive: true });
            resizeObserver = new ResizeObserver(measure);
            resizeObserver.observe(viewport);
          }
          if (layer) {
            resizeObserver ??= new ResizeObserver(measure);
            resizeObserver.observe(layer);
            styleObserver = new MutationObserver(measure);
            styleObserver.observe(layer, { attributes: true, attributeFilter: ["style"] });
          }
        }
        if (!viewport || !layer) {
          setGeometryIfChanged(null);
          return;
        }

        const viewportRect = viewport.getBoundingClientRect();
        const layerRect = layer.getBoundingClientRect();
        const viewportStyle = getComputedStyle(viewport);
        if (
          viewportRect.width <= 0 ||
          viewportRect.height <= 0 ||
          layerRect.width <= 0 ||
          viewportStyle.display === "none" ||
          viewportStyle.visibility === "hidden" ||
          viewportStyle.opacity === "0"
        ) {
          setGeometryIfChanged(null);
          return;
        }
        setGeometryIfChanged({
          left: viewportRect.left,
          top: viewportRect.top,
          width: viewportRect.width,
          height: viewportRect.height,
          layerLeft: layerRect.left,
          pixelsPerSecond: timelinePixelsPerSecond(layer.style.width, layerRect.width),
        });
      });
    };

    const checkReplacement = () => {
      const nextViewport = document.querySelector<HTMLElement>("[data-timeline-scroll-viewport]");
      const nextLayer =
        nextViewport?.querySelector<HTMLElement>("[data-timeline-time-layer]") ?? null;
      if (nextViewport !== viewport || nextLayer !== layer) measure();
    };

    replacementObserver = new MutationObserver(checkReplacement);
    replacementObserver.observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    measure();
    return () => {
      replacementObserver?.disconnect();
      resizeObserver?.disconnect();
      styleObserver?.disconnect();
      viewport?.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    if (!geometry) {
      setTooltip(null);
      return;
    }
    const sorted = sortNotes(notes);
    const updateTooltip = (event: PointerEvent) => {
      if (
        event.clientX < geometry.left ||
        event.clientX > geometry.left + geometry.width ||
        event.clientY < geometry.top ||
        event.clientY > geometry.top + geometry.height ||
        geometry.pixelsPerSecond <= 0
      ) {
        setTooltip(null);
        return;
      }
      const time = (event.clientX - geometry.layerLeft) / geometry.pixelsPerSecond;
      const pointTolerance = Math.max(5 / geometry.pixelsPerSecond, 0.06);
      const rangeTolerance = Math.max(2 / geometry.pixelsPerSecond, 0.02);
      const note = noteAtTime(sorted, time, pointTolerance, rangeTolerance);
      if (!note) {
        setTooltip(null);
        return;
      }
      setTooltip({ noteId: note.id, x: event.clientX, y: event.clientY });
    };
    window.addEventListener("pointermove", updateTooltip, true);
    return () => window.removeEventListener("pointermove", updateTooltip, true);
  }, [geometry, notes]);

  if (!geometry) return null;
  const tooltipNote = tooltip ? notes.find((note) => note.id === tooltip.noteId) : null;

  return (
    <>
      <div
        className="fn-timeline-overlay"
        aria-hidden="true"
        style={{
          left: geometry.left,
          top: geometry.top,
          width: geometry.width,
          height: geometry.height,
        }}
      >
        {sortNotes(notes).map((note) => {
          const left = geometry.layerLeft + note.start * geometry.pixelsPerSecond - geometry.left;
          const isHighlighted =
            note.id === activeNoteId || note.id === hoveredNoteId || note.id === playbackNoteId;
          const sharedStyle = {
            left,
            height: geometry.height,
          };
          return note.end === null ? (
            <div
              key={note.id}
              className="fn-timeline-note-point"
              data-highlighted={isHighlighted ? "true" : undefined}
              style={sharedStyle}
            />
          ) : (
            <div
              key={note.id}
              className="fn-timeline-note-range"
              data-highlighted={isHighlighted ? "true" : undefined}
              style={{
                ...sharedStyle,
                width: Math.max(2, (note.end - note.start) * geometry.pixelsPerSecond),
              }}
            />
          );
        })}
      </div>
      {tooltipNote && tooltip && <NoteTooltip note={tooltipNote} x={tooltip.x} y={tooltip.y} />}
    </>
  );
}
