export type Locale = "es" | "en";

export interface Feature {
  index: string;
  title: string;
  body: string;
}

export interface ScreenshotStep {
  number: string;
  title: string;
  body: string;
  image: string;
  alt: string;
}

export interface Shortcut {
  keys: string;
  action: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface InstallStep {
  text: string;
  link?: "chromeWebStore" | "releases";
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface LandingContent {
  nav: {
    audience: string;
    features: string;
    howToUse: string;
    privacy: string;
    download: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    browserAvailability: string;
    repositoryLink: string;
    localNote: string;
    mediaCaption: string;
  };
  answer: {
    eyebrow: string;
    title: string;
    body: string;
    facts: QuickFact[];
  };
  audience: {
    eyebrow: string;
    title: string;
    body: string;
    tag: string;
  };
  features: {
    eyebrow: string;
    title: string;
    items: Feature[];
  };
  copy: {
    eyebrow: string;
    title: string;
    body: string;
    caption: string;
  };
  shortcuts: {
    eyebrow: string;
    title: string;
    rows: Shortcut[];
    browserNote: string;
  };
  themes: {
    eyebrow: string;
    title: string;
    body: string;
    alt: string;
  };
  install: {
    eyebrow: string;
    title: string;
    ctaTitle: string;
    ctaBody: string;
    primaryCta: string;
    primaryHint: string;
    chromeTitle: string;
    chromeSteps: InstallStep[];
    firefoxTitle: string;
    firefoxSteps: InstallStep[];
  };
  howToUse: {
    eyebrow: string;
    title: string;
    steps: ScreenshotStep[];
    agentNote: string;
  };
  privacySummary: {
    title: string;
    body: string;
    link: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  disclaimer: string;
  footer: {
    privacy: string;
    terms: string;
    github: string;
  };
}

export const landingContent: Record<Locale, LandingContent> = {
  es: {
    nav: {
      audience: "Para quién",
      features: "Funciones",
      howToUse: "Cómo usar",
      privacy: "Privacidad",
      download: "Instalar en Chrome",
      languageLabel: "Read in English",
    },
    hero: {
      eyebrow: "Notas de revisión para HyperFrames y video local",
      title: "Revisa cada cuadro, en Studio o en video local.",
      description:
        "Frame Notes es una extensión gratuita y de código abierto para marcar instantes o rangos al frame en HyperFrames Studio o en un video local, escribir qué debe cambiar y compartir contexto con tu agente de IA.",
      primaryCta: "Instalar en Chrome",
      secondaryCta: "Descargar para Firefox",
      browserAvailability: "Disponible para Chrome y Firefox",
      repositoryLink: "Ver en GitHub",
      localNote: "Sin cuenta. Sin nube. En tu dispositivo.",
      mediaCaption: "Una nota de 0,2 s a las 12:00, visible en la línea de tiempo.",
    },
    answer: {
      eyebrow: "Respuesta rápida",
      title: "¿Qué es Frame Notes?",
      body: "Frame Notes es una extensión gratuita y de código abierto para Chrome y Firefox que permite marcar instantes o rangos al frame en HyperFrames Studio o en videos locales, escribir o dictar notas y entregarlas a un agente de IA como archivos review-notes en Markdown y JSON. Las notas se guardan en el navegador, se sincronizan con el proyecto de Studio o se descargan junto al video.",
      facts: [
        { label: "Coste", value: "Gratis · Apache 2.0" },
        { label: "Instalación", value: "Chrome Web Store o ZIP/XPI" },
        { label: "Privacidad", value: "Sin cuentas, analítica ni nube" },
        { label: "Salida", value: "Markdown + JSON sincronizados o descargables" },
      ],
    },
    audience: {
      eyebrow: "Para quién",
      title: "Para editores que revisan composiciones o videos largos con un agente de IA.",
      body: "Cuando un cambio depende del cuadro exacto, un comentario como «arregla esto» no basta. Deja la marca en la composición o en el video renderizado, añade una nota y permite que tu herramienta local lea el contexto.",
      tag: "HyperFrames Studio en el navegador · videos locales",
    },
    features: {
      eyebrow: "Hecho para revisar con precisión",
      title: "El contexto vive donde ocurre el cambio.",
      items: [
        {
          index: "01",
          title: "Rangos con milisegundos y cuadros",
          body: "Anota un instante o un segmento con sus tiempos y números de cuadro.",
        },
        {
          index: "02",
          title: "Marca 0,2 s dentro de 30 minutos",
          body: "Acerca la línea de tiempo y usa la tira de detalle para revisar rangos subsegundo.",
        },
        {
          index: "03",
          title: "Ajusta ±1 cuadro",
          body: "Mueve el inicio o el final de un rango con precisión de un solo cuadro.",
        },
        {
          index: "04",
          title: "Repite un rango",
          body: "Activa el bucle de la nota mientras compruebas una transición o un corte.",
        },
        {
          index: "05",
          title: "Copia todas las notas",
          body: "Copia tiempos y texto con un clic, listo para pegar en un agente.",
        },
        {
          index: "06",
          title: "Archivos listos para tu agente",
          body: "En Studio sincroniza review-notes.json y review-notes.md; en un video local puedes descargar versiones Markdown y JSON junto al archivo.",
        },
        {
          index: "07",
          title: "Dictado opcional",
          body: "Usa el reconocimiento en dispositivo de Chrome o, tras aceptar, Whisper local.",
        },
        {
          index: "08",
          title: "Tema oscuro o papel",
          body: "El panel sigue el tema de Studio y también incluye una vista clara.",
        },
      ],
    },
    copy: {
      eyebrow: "Un clic para compartir el contexto",
      title: "Texto de notas que un agente puede leer.",
      body: "«Copiar todo» coloca el texto en el portapapeles únicamente cuando lo pulsas. Este es el formato producido por el formateador de la extensión:",
      caption: "Formato real de Frame Notes · 30 fps",
    },
    shortcuts: {
      eyebrow: "Atajos",
      title: "Anota sin apartarte de la revisión.",
      rows: [
        { keys: "Alt+N", action: "Nueva nota en el cabezal" },
        { keys: "Alt+I", action: "Fijar inicio del rango" },
        { keys: "Alt+O", action: "Fijar final del rango" },
        { keys: "Enter", action: "Guardar la nota" },
        { keys: "Mayús+Enter", action: "Salto de línea" },
        { keys: "Esc", action: "Cancelar edición" },
        { keys: "Alt+Mayús+C", action: "Copiar todas las notas" },
        { keys: "Alt+M", action: "Minimizar o expandir el panel" },
        { keys: "Alt+V", action: "Iniciar dictado" },
      ],
      browserNote:
        "Los comandos registrados en el navegador usan Alt+Mayús+N/I/O/C por defecto y se pueden reasignar en los ajustes de atajos de la extensión.",
    },
    themes: {
      eyebrow: "Se integra con Studio",
      title: "Claro como papel, oscuro como la sala de edición.",
      body: "El panel acompaña el tema oscuro o claro de HyperFrames Studio.",
      alt: "Panel de Frame Notes en el tema claro tipo papel de Studio",
    },
    install: {
      eyebrow: "Cómo instalar",
      title: "Instala la extensión en tu navegador.",
      ctaTitle: "Instala Frame Notes en Chrome en menos de un minuto.",
      ctaBody:
        "La vía recomendada es Chrome Web Store: recibes actualizaciones automáticas y evitas cargar el ZIP manualmente.",
      primaryCta: "Instalar en Chrome",
      primaryHint: "Gratis · sin cuenta · código abierto",
      chromeTitle: "Chrome, Edge o Brave",
      chromeSteps: [
        { text: "Instala desde Chrome Web Store.", link: "chromeWebStore" },
        {
          text: "Como alternativa, descarga el ZIP más reciente desde GitHub Releases y descomprímelo.",
          link: "releases",
        },
        { text: "Abre chrome://extensions y activa el modo de desarrollador." },
        { text: "Elige «Load unpacked» y selecciona la carpeta descomprimida." },
      ],
      firefoxTitle: "Firefox",
      firefoxSteps: [
        { text: "Descarga el archivo XPI desde GitHub Releases.", link: "releases" },
        {
          text: "Abre about:debugging#/runtime/this-firefox y elige «Load Temporary Add-on».",
        },
        { text: "Selecciona el XPI. Una compilación sin firma es temporal hasta que esté en AMO." },
      ],
    },
    howToUse: {
      eyebrow: "Cómo usar",
      title: "Del cabezal de reproducción a una revisión clara.",
      steps: [
        {
          number: "01",
          title: "Abre Studio o un video local",
          body: "Ejecuta npx hyperframes preview para revisar una composición, o abre el popup de Frame Notes y elige «Revisar un video local» para arrastrar un archivo.",
          image: "/media/local-video-review.png",
          alt: "Frame Notes revisando un video local con notas en la línea de tiempo",
        },
        {
          number: "02",
          title: "Marca inicio y final",
          body: "Pulsa Alt+N para crear una nota. Usa Alt+I y Alt+O en los cuadros que delimitan el rango y escribe el contexto.",
          image: "/media/editor-range.png",
          alt: "Editor de Frame Notes abierto con los controles de inicio y final del rango",
        },
        {
          number: "03",
          title: "Afina el instante",
          body: "Acerca la línea de tiempo para ver rangos breves; en Studio, la tira de detalle ayuda con cortes subsegundo y puedes ajustar cada borde por un cuadro.",
          image: "/media/detail-strip.png",
          alt: "Detalle de la línea de tiempo con una nota de 0,2 segundos",
        },
      ],
      agentNote:
        "Al terminar, pulsa «Copiar todo», deja que tu agente lea review-notes.md desde la raíz del proyecto de Studio o descarga los archivos junto al video local.",
    },
    privacySummary: {
      title: "Tus notas siguen en tu máquina.",
      body: "Frame Notes no tiene cuentas, analítica ni telemetría. Las notas se guardan en el almacenamiento local de la extensión; en Studio se reflejan en los archivos del proyecto y en video local se exportan manualmente.",
      link: "Lee la política de privacidad",
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Compatibilidad y límites.",
      items: [
        {
          question: "¿Puedo usar Frame Notes sin HyperFrames?",
          answer:
            "Sí. Abre el popup de la extensión, elige «Revisar un video local» y arrastra un archivo de video. Las notas quedan en el navegador y puedes copiarlas o descargarlas como Markdown y JSON.",
        },
        {
          question: "¿Funciona con la aplicación de escritorio?",
          answer:
            "No. Frame Notes funciona con HyperFrames Studio abierto en el navegador o con su propia página de revisión de video local, no dentro de la aplicación de escritorio.",
        },
        {
          question: "¿Qué pasa si cambia la API de archivos de Studio?",
          answer:
            "La API de archivos interna de Studio puede cambiar entre versiones. Copiar las notas sigue disponible.",
        },
        {
          question: "¿El dictado funciona en todos los navegadores?",
          answer:
            "La disponibilidad depende del navegador y de sus servicios de reconocimiento. El dictado es opcional y solo empieza cuando lo solicitas.",
        },
        {
          question: "¿Firefox está probado igual que Chrome?",
          answer: "No. El funcionamiento en Firefox está menos probado que en Chrome.",
        },
      ],
    },
    disclaimer:
      "Frame Notes es un proyecto independiente de código abierto, no está afiliado ni cuenta con el respaldo de HeyGen o HyperFrames. HyperFrames es una marca registrada de su propietario.",
    footer: {
      privacy: "Privacidad",
      terms: "Términos",
      github: "GitHub",
    },
  },
  en: {
    nav: {
      audience: "Who it's for",
      features: "Features",
      howToUse: "How to use",
      privacy: "Privacy",
      download: "Install for Chrome",
      languageLabel: "Leer en español",
    },
    hero: {
      eyebrow: "Review notes for HyperFrames and local video",
      title: "Review every frame, in Studio or local video.",
      description:
        "Frame Notes is a free, open-source extension for marking frame-accurate moments or ranges in HyperFrames Studio or a local video, writing what needs to change, and sharing context with your AI agent.",
      primaryCta: "Install for Chrome",
      secondaryCta: "Download for Firefox",
      browserAvailability: "Available for Chrome and Firefox",
      repositoryLink: "View on GitHub",
      localNote: "No account. No cloud. On your device.",
      mediaCaption: "A 0.2 s note at 12:00, visible on the timeline.",
    },
    answer: {
      eyebrow: "Quick answer",
      title: "What is Frame Notes?",
      body: "Frame Notes is a free, open-source Chrome and Firefox extension for marking frame-accurate moments or ranges in HyperFrames Studio or local videos, typing or dictating notes, and handing them to an AI agent as review-notes files in Markdown and JSON. Notes are saved in the browser, synced to the Studio project, or downloaded beside the video.",
      facts: [
        { label: "Cost", value: "Free · Apache 2.0" },
        { label: "Install", value: "Chrome Web Store or ZIP/XPI" },
        { label: "Privacy", value: "No accounts, analytics, or cloud" },
        { label: "Output", value: "Synced or downloadable Markdown + JSON" },
      ],
    },
    audience: {
      eyebrow: "Who it's for",
      title: "For editors reviewing compositions or long videos with an AI agent.",
      body: "When a change depends on an exact frame, “fix this” is not enough. Leave a marker in the composition or rendered video, add a note, and let your local tools read the context.",
      tag: "HyperFrames Studio in the browser · local videos",
    },
    features: {
      eyebrow: "Built for precise review",
      title: "Context lives where the change happens.",
      items: [
        {
          index: "01",
          title: "Ranges in milliseconds and frames",
          body: "Annotate a moment or segment with its timecodes and frame numbers.",
        },
        {
          index: "02",
          title: "Mark 0.2 s inside a 30-minute video",
          body: "Zoom the timeline and use the detail strip to review sub-second ranges.",
        },
        {
          index: "03",
          title: "Nudge by ±1 frame",
          body: "Move a range's start or end with single-frame precision.",
        },
        {
          index: "04",
          title: "Loop a range",
          body: "Loop the note while you check a transition or a cut.",
        },
        {
          index: "05",
          title: "Copy every note",
          body: "Copy timecodes and text with one click, ready to paste into an agent.",
        },
        {
          index: "06",
          title: "Files ready for your agent",
          body: "In Studio it syncs review-notes.json and review-notes.md; for a local video you can download Markdown and JSON versions beside the file.",
        },
        {
          index: "07",
          title: "Optional dictation",
          body: "Use Chrome on-device recognition or, after consent, local Whisper.",
        },
        {
          index: "08",
          title: "Dark or paper theme",
          body: "The panel follows Studio's theme and includes a light view.",
        },
      ],
    },
    copy: {
      eyebrow: "One click to share context",
      title: "Notes an agent can read.",
      body: "Copy all writes the text to your clipboard only when you click it. This is the format produced by the extension's formatter:",
      caption: "Actual Frame Notes format · 30 fps",
    },
    shortcuts: {
      eyebrow: "Shortcuts",
      title: "Take notes without leaving the review.",
      rows: [
        { keys: "Alt+N", action: "New note at the playhead" },
        { keys: "Alt+I", action: "Set range start" },
        { keys: "Alt+O", action: "Set range end" },
        { keys: "Enter", action: "Save the note" },
        { keys: "Shift+Enter", action: "Insert a newline" },
        { keys: "Esc", action: "Cancel editing" },
        { keys: "Alt+Shift+C", action: "Copy all notes" },
        { keys: "Alt+M", action: "Minimize or expand the panel" },
        { keys: "Alt+V", action: "Start dictation" },
      ],
      browserNote:
        "Registered browser commands default to Alt+Shift+N/I/O/C and can be remapped in the extension's shortcut settings.",
    },
    themes: {
      eyebrow: "Fits right into Studio",
      title: "Paper-light or edit-suite dark.",
      body: "The panel follows HyperFrames Studio's dark or light theme.",
      alt: "Frame Notes panel in Studio's light paper theme",
    },
    install: {
      eyebrow: "How to install",
      title: "Install the extension in your browser.",
      ctaTitle: "Install Frame Notes for Chrome in under a minute.",
      ctaBody:
        "The recommended path is the Chrome Web Store: you get automatic updates and avoid loading the ZIP manually.",
      primaryCta: "Install for Chrome",
      primaryHint: "Free · no account · open source",
      chromeTitle: "Chrome, Edge, or Brave",
      chromeSteps: [
        { text: "Install from the Chrome Web Store.", link: "chromeWebStore" },
        {
          text: "Alternatively, download the latest ZIP from GitHub Releases and unzip it.",
          link: "releases",
        },
        { text: "Open chrome://extensions and enable Developer mode." },
        { text: "Choose “Load unpacked” and select the unzipped folder." },
      ],
      firefoxTitle: "Firefox",
      firefoxSteps: [
        { text: "Download the XPI from GitHub Releases.", link: "releases" },
        {
          text: "Open about:debugging#/runtime/this-firefox and choose “Load Temporary Add-on”.",
        },
        {
          text: "Select the XPI. An unsigned build is temporary until an AMO listing is available.",
        },
      ],
    },
    howToUse: {
      eyebrow: "How to use",
      title: "From playhead to a clear review note.",
      steps: [
        {
          number: "01",
          title: "Open Studio or a local video",
          body: "Run npx hyperframes preview to review a composition, or open the Frame Notes popup and choose “Review a local video” to drop in a file.",
          image: "/media/local-video-review.png",
          alt: "Frame Notes reviewing a local video with notes on the timeline",
        },
        {
          number: "02",
          title: "Mark the start and end",
          body: "Press Alt+N to start a note. Use Alt+I and Alt+O on the frames that bound the range, then write the context.",
          image: "/media/editor-range.png",
          alt: "Frame Notes editor open with range start and end controls",
        },
        {
          number: "03",
          title: "Fine-tune the moment",
          body: "Zoom the timeline to see short ranges; in Studio, the detail strip helps with sub-second cuts and either edge can be adjusted by one frame.",
          image: "/media/detail-strip.png",
          alt: "Timeline detail view with a 0.2-second note",
        },
      ],
      agentNote:
        "When you're done, click Copy all, let your agent read review-notes.md from the Studio project root, or download the files beside the local video.",
    },
    privacySummary: {
      title: "Your notes stay on your machine.",
      body: "Frame Notes has no accounts, analytics, or telemetry. Notes are saved in the extension's local storage; in Studio they are mirrored to project files and for local video they are exported manually.",
      link: "Read the privacy policy",
    },
    faq: {
      eyebrow: "Frequently asked",
      title: "Compatibility and limits.",
      items: [
        {
          question: "Can I use Frame Notes without HyperFrames?",
          answer:
            "Yes. Open the extension popup, choose “Review a local video”, and drop in a video file. Notes stay in the browser and can be copied or downloaded as Markdown and JSON.",
        },
        {
          question: "Does it work with the desktop app?",
          answer:
            "No. Frame Notes works with HyperFrames Studio in the browser or with its own local-video review page, not inside the desktop app.",
        },
        {
          question: "What if Studio's file API changes?",
          answer:
            "Studio's internal file API may change between versions. Copying notes remains available.",
        },
        {
          question: "Does dictation work in every browser?",
          answer:
            "Availability depends on the browser and its recognition services. Dictation is optional and starts only when you request it.",
        },
        {
          question: "Is Firefox tested as much as Chrome?",
          answer: "No. Firefox runtime behavior is less tested than Chrome.",
        },
      ],
    },
    disclaimer:
      "Frame Notes is an independent open-source project, not affiliated with or endorsed by HeyGen or HyperFrames. HyperFrames is a trademark of its owner.",
    footer: {
      privacy: "Privacy",
      terms: "Terms",
      github: "GitHub",
    },
  },
};

export const seoMetadata: Record<Locale, { title: string; description: string }> = {
  es: {
    title: "Frame Notes: notas al frame para HyperFrames y video local",
    description:
      "Extensión gratuita y de código abierto para Chrome y Firefox: marca rangos al frame en HyperFrames Studio o videos locales, escribe o dicta notas y compártelas con tu agente de IA en review-notes.md y .json.",
  },
  en: {
    title: "Frame Notes: HyperFrames & local video notes",
    description:
      "Free, open-source Chrome and Firefox extension: mark frame-accurate time ranges in HyperFrames Studio or local videos, type or dictate notes, and hand them to your AI agent as review-notes.md and .json.",
  },
};

export const copyExample: Record<Locale, string> = {
  es: `Notas de revisión — long-demo (3 notas, 30 fps)
1) 12:00.000 → 12:00.200 (f21600–f21606, 0.200 s): Revisar el ritmo del título.
2) 12:14.433 → 12:22.833 (f22033–f22285, 8.400 s): Revisar el corte después del movimiento de cámara.
3) 12:31.000 (f22530): Usar este cuadro como referencia.`,
  en: `Review notes — long-demo (3 notes, 30 fps)
1) 12:00.000 → 12:00.200 (f21600–f21606, 0.200 s): Check the title timing.
2) 12:14.433 → 12:22.833 (f22033–f22285, 8.400 s): Review the cut after the camera move.
3) 12:31.000 (f22530): Use this frame as the reference.`,
};
