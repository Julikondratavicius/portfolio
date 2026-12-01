import type { Project } from "@/lib/types";

/** Experimento propio. Fuente: repo ecos-del-vacio (js/data.js y el historial de commits). */
export const ecosDelVacio: Project = {
  slug: "ecos-del-vacio",
  order: 5,
  tier: "project",
  published: true,

  name: "Ecos del Vacío",
  client: "Ecos del Vacío",
  industry: { es: "Videojuego / Experimento", en: "Video game / Experiment" },
  year: "2026",
  accent: "#FFE27A",
  url: "https://ecos-del-vacio-five.vercel.app",
  personal: true,

  role: {
    es: "Game & Experience Designer — Diseño y desarrollo",
    en: "Game & Experience Designer — Design & development",
  },
  team: { es: "Experimento personal", en: "Personal experiment" },
  timeline: { es: "2 días · 11 versiones", en: "2 days · 11 versions" },
  platforms: { es: "Navegador · Teclado, mouse y mando", en: "Browser · Keyboard, mouse & gamepad" },
  tags: ["Game Design", "Narrative", "Experiment", "AI-built"],

  tagline: {
    es: "Un juego de acción donde el pasado cambia el presente",
    en: "An action game where the past changes the present",
  },
  headline: {
    es: "Una aventura 2D de acción y memoria que se juega en el navegador. La pensé, diseñé y construí con IA, iterando como si fuera un producto: jugar, detectar fricción, ajustar.",
    en: "A 2D action-and-memory adventure you play in the browser. I conceived, designed and built it with AI, iterating like a product: play, spot the friction, adjust.",
  },
  summary: {
    es: "Mi experimento propio: un juego de acción en pixel art con tres capítulos, dos épocas para viajar en el tiempo, cinco personajes y cuatro finales. Sin motor ni imágenes: todo el arte y la música están generados en código. Se juega directo en el navegador.",
    en: "My own experiment: a pixel-art action game with three chapters, two eras to travel between, five characters and four endings. No engine and no image files: all the art and music are generated in code. You play it straight in the browser.",
  },

  cover: {
    src: "/images/projects/ecos-title.webp",
    alt: { es: "Pantalla de título de Ecos del Vacío", en: "Ecos del Vacío title screen" },
    width: 1600,
    height: 900,
  },

  metrics: [
    { value: "3", label: { es: "Capítulos jugables", en: "Playable chapters" } },
    { value: "4", label: { es: "Finales según tus decisiones", en: "Endings driven by your choices" } },
    { value: "11", label: { es: "Versiones en 2 días", en: "Versions in 2 days" } },
  ],

  chapters: [
    {
      id: "problem",
      eyebrow: { es: "El experimento", en: "The experiment" },
      title: {
        es: "¿Hasta dónde llega un diseñador construyendo un juego completo con IA?",
        en: "How far can a designer get building a complete game with AI?",
      },
      body: {
        es: [
          "Ecos del Vacío nació como una prueba personal: diseñar una experiencia completa, no una maqueta. Historia, combate, progresión, música y menús, todo jugable de principio a fin.",
          "Un juego es el producto más exigente para practicar diseño de experiencia: si el primer minuto confunde o un jefe se siente injusto, el jugador lo cierra. No hay onboarding que lo salve.",
        ],
        en: [
          "Ecos del Vacío started as a personal test: design a complete experience, not a mockup. Story, combat, progression, music and menus, all playable from start to finish.",
          "A game is the most demanding product to practice experience design on: if the first minute is confusing or a boss feels unfair, the player closes it. No onboarding will save it.",
        ],
      },
      media: {
        src: "/images/projects/ecos-title.webp",
        alt: { es: "Pantalla de título con los personajes alrededor del brasero", en: "Title screen with the characters around the brazier" },
        width: 1600,
        height: 900,
        caption: { es: "Pantalla de título en pixel art, dibujada en código.", en: "Pixel-art title screen, drawn in code." },
      },
    },
    {
      id: "product",
      eyebrow: { es: "El juego", en: "The game" },
      title: {
        es: "Pelear en el presente, cambiar el pasado",
        en: "Fight in the present, change the past",
      },
      body: {
        es: [
          "Jugás como Aria, que despierta sin recuerdos en Alba Rota, un mundo donde el Sol se rompió. A través de grietas viajás mil años atrás, a Alba Dorada, donde no hay combate: lo que hacés ahí cambia el presente. Plantar una semilla en el pasado hace crecer el puente de raíces que necesitás hoy.",
        ],
        en: [
          "You play as Aria, who wakes up with no memories in Alba Rota, a world where the Sun broke. Through rifts you travel a thousand years back to Alba Dorada, where there's no combat: what you do there changes the present. Planting a seed in the past grows the root bridge you need today.",
        ],
      },
      bullets: {
        es: [
          "Tres capítulos: el bosque que recuerda, la ciudad que miente y la torre del último instante.",
          "Cinco personajes con estilos distintos: tres libres y dos que se desbloquean jugando.",
          "Cuatro armas que suben de nivel con el uso y 13 mejoras, cuatro de ellas sinergias entre sí.",
          "Jefes con fases, nueve recuerdos para encontrar, 15 insignias y cuatro finales según cómo decidas.",
          "Tres dificultades, desde una pensada para disfrutar la historia hasta Pesadilla.",
        ],
        en: [
          "Three chapters: the forest that remembers, the city that lies and the tower of the last instant.",
          "Five characters with distinct play styles: three free and two unlocked by playing.",
          "Four weapons that level up with use and 13 upgrades, four of them synergies with each other.",
          "Bosses with phases, nine memories to find, 15 badges and four endings depending on your choices.",
          "Three difficulties, from one made to enjoy the story to Nightmare.",
        ],
      },
      gallery: [
        {
          src: "/images/projects/ecos-present.webp",
          alt: { es: "El bosque en el presente, oscuro y en ruinas", en: "The forest in the present, dark and in ruins" },
          width: 1600,
          height: 900,
          caption: { es: "Alba Rota, el presente.", en: "Alba Rota, the present." },
        },
        {
          src: "/images/projects/ecos-past.webp",
          alt: { es: "El mismo bosque mil años antes, verde y luminoso", en: "The same forest a thousand years earlier, green and bright" },
          width: 1600,
          height: 900,
          caption: { es: "Alba Dorada, el mismo lugar mil años antes.", en: "Alba Dorada, the same place a thousand years earlier." },
        },
        {
          src: "/images/projects/ecos-combat.webp",
          alt: { es: "Combate contra varios enemigos en la ciudad", en: "Combat against several enemies in the city" },
          width: 1600,
          height: 900,
          caption: { es: "Combate en el Capítulo II.", en: "Combat in Chapter II." },
        },
        {
          src: "/images/projects/ecos-boss.webp",
          alt: { es: "Pelea contra el jefe Viejo Raíz", en: "Fight against the Viejo Raíz boss" },
          width: 1600,
          height: 900,
          caption: { es: "Viejo Raíz, el primer jefe.", en: "Viejo Raíz, the first boss." },
        },
      ],
    },
    {
      id: "iteration",
      eyebrow: { es: "Cómo se iteró", en: "How it evolved" },
      title: {
        es: "Once versiones: jugar, encontrar la fricción, corregir",
        en: "Eleven versions: play, find the friction, fix",
      },
      body: {
        es: [
          "La primera versión funcionaba, pero no se sentía bien. Cada iteración salió de jugarlo y anotar dónde me trababa o me aburría, igual que en un test de usabilidad.",
        ],
        en: [
          "The first version worked, but it didn't feel right. Every iteration came from playing it and noting where I got stuck or bored, just like a usability test.",
        ],
      },
      bullets: {
        es: [
          "Primer minuto: oleadas graduales, enemigos que anuncian su ataque y un objetivo siempre visible. Después, un tutorial tranquilo con muñeco de práctica.",
          "Guía en contexto: Lumo, un compañero de luz, da consejos fijos arriba de la pantalla, debajo del objetivo, en vez de bloquear el juego con carteles.",
          "Sensación de golpe: chispas direccionales, destello de impacto, pausa en los remates y vida extra al despejar una sala.",
          "Menús unificados en pixel art, con soporte de teclado, mouse y mando.",
          "Rehice la historia completa alrededor del viaje en el tiempo, que pasó de idea a mecánica central.",
          "Música por capas que cambia según la época, el combate, la vida que te queda y cada jefe.",
        ],
        en: [
          "First minute: gradual waves, enemies that telegraph their attacks and an always-visible objective. Later, a calm tutorial with a training dummy.",
          "In-context guidance: Lumo, a light companion, gives tips pinned at the top of the screen, below the objective, instead of blocking the game with pop-ups.",
          "Hit feel: directional sparks, impact flash, a pause on finishers and health back when you clear a room.",
          "Unified pixel-art menus, with keyboard, mouse and gamepad support.",
          "I rewrote the whole story around time travel, which went from an idea to the core mechanic.",
          "Layered music that changes with the era, combat, your remaining health and each boss.",
        ],
      },
      gallery: [
        {
          src: "/images/projects/ecos-difficulty.webp",
          alt: { es: "Pantalla de selección de dificultad", en: "Difficulty selection screen" },
          width: 1600,
          height: 900,
          caption: { es: "Elegir dificultad: cada tarjeta muestra qué esperar.", en: "Choosing difficulty: each card shows what to expect." },
        },
        {
          src: "/images/projects/ecos-characters.webp",
          alt: { es: "Pantalla de selección de personaje", en: "Character selection screen" },
          width: 1600,
          height: 900,
          caption: { es: "Cinco formas de Aria, cada una con su habilidad.", en: "Five forms of Aria, each with its own ability." },
        },
      ],
    },
  ],

  decisions: [],

  learnings: {
    es: [
      "El primer minuto lo es todo: la mayoría de los cambios fueron para que nadie se pierda ni se frustre al empezar.",
      "Una mecánica fuerte ordena todo lo demás: cuando el viaje en el tiempo pasó al centro, la historia, los niveles y la música encontraron su lugar.",
      "Con IA el costo de probar una idea es bajísimo, así que el trabajo de diseño se mueve a decidir qué vale la pena y qué no.",
    ],
    en: [
      "The first minute is everything: most of the changes were so nobody gets lost or frustrated at the start.",
      "One strong mechanic organizes everything else: once time travel moved to the center, the story, levels and music found their place.",
      "With AI the cost of trying an idea is tiny, so the design work shifts to deciding what's worth it and what isn't.",
    ],
  },
  ai: {
    title: { es: "Un juego entero construido con IA", en: "A whole game built with AI" },
    body: {
      es: "Lo construí con Claude Code en JavaScript puro sobre Canvas: sin motor de juego, sin librerías y sin archivos de imagen ni de audio. El pixel art se dibuja en código y la música se sintetiza en el navegador con Web Audio. Yo puse la dirección de diseño, las reglas y el criterio en cada iteración; la IA, la velocidad para probarlas.",
      en: "I built it with Claude Code in plain JavaScript on Canvas: no game engine, no libraries and no image or audio files. The pixel art is drawn in code and the music is synthesized in the browser with Web Audio. I set the design direction, the rules and the judgment on each iteration; AI brought the speed to try them.",
    },
    tools: ["Claude Code", "JavaScript", "Canvas", "Web Audio", "Vercel"],
  },
};
