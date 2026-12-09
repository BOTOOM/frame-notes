import { t } from "./i18n";
import { formatTime, type Note } from "./model";
import { useLocale } from "./use-locale";

interface NoteTooltipProps {
  note: Note;
  x: number;
  y: number;
}

export function NoteTooltip({ note, x, y }: NoteTooltipProps) {
  const locale = useLocale();
  const width = Math.min(280, Math.max(180, window.innerWidth - 16));
  const halfWidth = width / 2 + 8;
  const left = Math.min(Math.max(x, halfWidth), window.innerWidth - halfWidth);
  const above = y + 150 > window.innerHeight;
  const time =
    note.end === null
      ? formatTime(note.start)
      : `${formatTime(note.start)}–${formatTime(note.end)}`;

  return (
    <div
      className={`fn-note-tooltip${above ? " fn-note-tooltip--above" : ""}`}
      style={{ left, top: y, width }}
      role="tooltip"
    >
      <strong>{time}</strong>
      <span className="fn-note-tooltip-text">{note.text || t("notePlaceholder", locale)}</span>
    </div>
  );
}
