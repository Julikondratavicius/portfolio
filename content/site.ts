import type { Localized } from "@/lib/i18n";

export const site = {
  name: "Julián Kondratavicius",
  role: "AI Product Builder",
  email: "jjkondratavicius@gmail.com",
  linkedin: "https://www.linkedin.com/in/juli%C3%A1n-kondratavicius-8163b1189/",
  github: "https://github.com/Julikondratavicius",
  url: "https://www.jkondratavicius.com",
  /** Última revisión del contenido. Va al sitemap y a los datos estructurados: cambiala sólo si cambia el contenido. */
  updated: "2026-12-25",
  location: { es: "Rosario, Argentina", en: "Rosario, Argentina" },
  /**
   * Adónde llegan los mails de "Avisame cuando salga": la URL de un servicio de
   * formularios que reciba un POST con { email }. Vacío, el botón abre el correo
   * de la persona con el mensaje ya escrito.
   */
  waitlist: "",
} as const;

/** Los principios con los que trabajo. Señal de criterio, no de output. */
export const principles: {
  n: string;
  title: Localized<string>;
  body: Localized<string>;
}[] = [
  {
    n: "01",
    title: { es: "Sistemas antes que pantallas", en: "Systems before screens" },
    body: {
      es: "Una pantalla resuelve un caso; un sistema resuelve los próximos cincuenta. Diseño componentes, reglas y tokens que le dan velocidad al equipo cuando yo ya no estoy en esa reunión.",
      en: "A screen solves one case; a system solves the next fifty. I design components, rules and tokens that keep the team fast long after I have left that meeting.",
    },
  },
  {
    n: "02",
    title: { es: "El dato manda sobre la opinión", en: "Data beats opinion" },
    body: {
      es: "Toda decisión de diseño se apoya en algo: una entrevista, un embudo, un test. Cuando no hay dato, lo digo y diseño el experimento más barato para conseguirlo.",
      en: "Every design decision leans on something: an interview, a funnel, a test. When there is no data, I say so and design the cheapest experiment to get it.",
    },
  },
  {
    n: "03",
    title: {
      es: "Diseñar es decidir qué resignás",
      en: "Designing is choosing what to give up",
    },
    body: {
      es: "No existe la solución sin costo. Mi trabajo es hacer explícito el trade-off para que negocio, tecnología y producto decidan con la misma información.",
      en: "There is no solution without a cost. My job is to make the trade-off explicit so business, engineering and product decide with the same information.",
    },
  },
];

/** Cómo trabajo, en seis verbos. Una oración cada uno, sin jerga. */
export const process: { title: Localized<string>; text: Localized<string> }[] = [
  { title: { es: "Entender", en: "Understand" }, text: { es: "Hablo con quien lo va a usar y con quien lo paga. Casi nunca quieren lo mismo.", en: "I talk to who will use it and who pays for it. They rarely want the same thing." } },
  { title: { es: "Enfocar", en: "Focus" }, text: { es: "Elijo un solo problema para resolver primero.", en: "I pick one problem to solve first." } },
  { title: { es: "Mapear", en: "Map" }, text: { es: "Dibujo el recorrido completo, con todas las personas que participan.", en: "I draw the whole journey, with everyone involved in it." } },
  { title: { es: "Definir", en: "Define" }, text: { es: "Dejo escrito qué es el producto y qué no va a ser.", en: "I write down what the product is and what it won’t be." } },
  { title: { es: "Construir", en: "Build" }, text: { es: "Hago versiones que se pueden usar desde la primera semana.", en: "I make versions people can use from the first week." } },
  { title: { es: "Medir", en: "Measure" }, text: { es: "Miro qué pasa cuando la gente lo usa y corrijo.", en: "I watch what happens when people use it, and fix it." } },
];

export interface Job {
  company: string;
  what: Localized<string>;
  title: Localized<string>;
  /** Mismo formato que en los proyectos: "2023 — " significa que sigue. */
  period: string;
  /** Lleva al caso, si hay. */
  slug?: string;
}

export const experience: Job[] = [
  { company: "Blox", what: { es: "App para entrenadores y clubes", en: "App for coaches and clubs" }, title: { es: "Fundador, AI Product Builder", en: "Founder, AI Product Builder" }, period: "2026", slug: "blox" },
  { company: "doc24", what: { es: "Salud digital", en: "Digital health" }, title: { es: "Senior Product Designer", en: "Senior Product Designer" }, period: "2023 — ", slug: "doc24-wehealthy" },
  { company: "LetsBit", what: { es: "Billetera cripto", en: "Crypto wallet" }, title: { es: "UX/UI Designer", en: "UX/UI Designer" }, period: "2022 — 2023", slug: "letsbit" },
  { company: "Ualabee", what: { es: "Transporte público", en: "Public transport" }, title: { es: "UX/UI Designer", en: "UX/UI Designer" }, period: "2021 — 2022", slug: "ualabee" },
  { company: "Freelance", what: { es: "Productos y sitios para clientes propios", en: "Products and websites for my own clients" }, title: { es: "AI Product Builder", en: "AI Product Builder" }, period: "2020 — " },
];

export const education: {
  label: Localized<string>;
  title: Localized<string>;
  sub?: Localized<string>;
}[] = [
  {
    label: { es: "Grado", en: "Degree" },
    title: {
      es: "Lic. en Diseño Industrial y de Productos",
      en: "BA in Industrial & Product Design",
    },
  },
  {
    label: { es: "Especialización", en: "Specialization" },
    title: { es: "Diseñador UX/UI", en: "UX/UI Designer" },
  },
  {
    label: { es: "Webflow", en: "Webflow" },
    title: { es: "Webflow 101 Certification Exam", en: "Webflow 101 Certification Exam" },
    sub: { es: "Layouts Level 1 & 2", en: "Layouts Level 1 & 2" },
  },
];

