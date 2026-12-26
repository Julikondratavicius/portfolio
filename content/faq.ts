import type { Localized } from "@/lib/i18n";

/**
 * Preguntas y respuestas cortas y citables.
 * `faq` está en tercera persona y va a /llms.txt, /llms-full.txt y los datos
 * de la persona: ahí cada respuesta se tiene que entender sola.
 * `me` es la misma pregunta en primera persona, para "Sobre mí".
 * Con `me: null` la pregunta no aparece en la página.
 */
interface Qa { q: Localized<string>; a: Localized<string> }

export const faq: (Qa & { me?: Qa | null })[] = [
  {
    me: null,
    q: { es: "¿Quién es Julián Kondratavicius?", en: "Who is Julián Kondratavicius?" },
    a: {
      es: "Julián Kondratavicius es AI Product Builder en Rosario, Argentina, y trabaja en remoto. Lleva productos digitales de la idea a producción: estrategia, diseño y código en las mismas manos. Tiene más de 5 años en healthtech, fintech, movilidad y SaaS.",
      en: "Julián Kondratavicius is an AI Product Builder based in Rosario, Argentina, working remotely. He takes digital products from idea to production: strategy, design and code in the same hands. He has 5+ years across healthtech, fintech, mobility and SaaS.",
    },
  },
  {
    q: { es: "¿Qué es un AI Product Builder?", en: "What is an AI Product Builder?" },
    a: {
      es: "Un AI Product Builder es la persona que toma una idea y la convierte en un producto que funciona, usando IA para diseñar, prototipar y escribir el código. Reúne en una sola persona decisiones que solían repartirse entre producto, diseño y desarrollo.",
      en: "An AI Product Builder is the person who takes an idea and turns it into a working product, using AI to design, prototype and write the code. The role brings together decisions that used to be split between product, design and engineering.",
    },
  },
  {
    me: {
      q: { es: "¿En qué se diferencia de un Product Designer?", en: "How is it different from a Product Designer?" },
      a: {
        es: "Un Product Designer entrega el diseño; un AI Product Builder entrega el producto andando. Vengo del diseño de producto, así que cuido las dos cosas: la experiencia y lo que llega a producción.",
        en: "A Product Designer delivers the design; an AI Product Builder delivers the working product. I come from product design, so I look after both: the experience and what reaches production.",
      },
    },
    q: { es: "¿En qué se diferencia de un Product Designer?", en: "How is it different from a Product Designer?" },
    a: {
      es: "Un Product Designer entrega el diseño; un AI Product Builder entrega el producto andando. Julián viene del diseño de producto, así que cuida las dos cosas: la experiencia y lo que llega a producción.",
      en: "A Product Designer delivers the design; an AI Product Builder delivers the working product. Julián comes from product design, so he looks after both: the experience and what reaches production.",
    },
  },
  {
    me: {
      q: { es: "¿Qué productos construí con IA?", en: "What products have I built with AI?" },
      a: {
        es: "Blox, un SaaS para entrenadores y clubes; Content OS, que convierte una idea o un link en posteos listos; Ecos del Vacío, un videojuego que se juega en el navegador; y los sitios de Rosario Fitness Games y Konstrudesch. Este portfolio también.",
        en: "Blox, a SaaS for coaches and clubs; Content OS, which turns an idea or a link into finished posts; Ecos del Vacío, a video game you play in the browser; and the websites for Rosario Fitness Games and Konstrudesch. This portfolio too.",
      },
    },
    q: { es: "¿Qué productos construyó con IA?", en: "What products has he built with AI?" },
    a: {
      es: "Blox, un SaaS para entrenadores y clubes; Content OS, que convierte una idea o un link en posteos listos; Ecos del Vacío, un videojuego que se juega en el navegador; y los sitios de Rosario Fitness Games y Konstrudesch. Este portfolio también.",
      en: "Blox, a SaaS for coaches and clubs; Content OS, which turns an idea or a link into finished posts; Ecos del Vacío, a video game you play in the browser; and the websites for Rosario Fitness Games and Konstrudesch. This portfolio too.",
    },
  },
  {
    me: null,
    q: { es: "¿Qué parte del trabajo hace él?", en: "Which part of the work does he do?" },
    a: {
      es: "Toda: investiga el problema, define qué construir, diseña la experiencia, escribe el producto y lo publica. También trabaja dentro de equipos, con producto, desarrollo y negocio.",
      en: "All of it: he researches the problem, defines what to build, designs the experience, builds the product and ships it. He also works inside teams, with product, engineering and business.",
    },
  },
  {
    me: {
      q: { es: "¿Con qué empresas trabajé?", en: "Which companies have I worked with?" },
      a: {
        es: "doc24, donde soy Senior Product Designer de Wehealthy, LetsBit (hoy LB Finanzas) y Ualabee. Como freelance: Braintly, Rosario Fitness Games y Konstrudesch.",
        en: "doc24, where I am Senior Product Designer on Wehealthy, LetsBit (now LB Finanzas) and Ualabee. As a freelancer: Braintly, Rosario Fitness Games and Konstrudesch.",
      },
    },
    q: { es: "¿Con qué empresas trabajó?", en: "Which companies has he worked with?" },
    a: {
      es: "doc24, donde es Senior Product Designer de Wehealthy, LetsBit (hoy LB Finanzas) y Ualabee. Como freelance: Braintly, Rosario Fitness Games y Konstrudesch.",
      en: "doc24, where he is Senior Product Designer on Wehealthy, LetsBit (now LB Finanzas) and Ualabee. As a freelancer: Braintly, Rosario Fitness Games and Konstrudesch.",
    },
  },
  {
    me: {
      q: { es: "¿Estoy disponible para nuevos proyectos?", en: "Am I available for new work?" },
      a: {
        es: "Sí. Estoy abierto a roles remotos y a proyectos de 0 a 1. Lo mejor es escribirme a jjkondratavicius@gmail.com.",
        en: "Yes. I’m open to remote roles and 0 to 1 projects. The best way to reach me is jjkondratavicius@gmail.com.",
      },
    },
    q: { es: "¿Está disponible para nuevos proyectos?", en: "Is he available for new work?" },
    a: {
      es: "Sí. Está abierto a roles remotos y a proyectos de 0 a 1. El mejor contacto es jjkondratavicius@gmail.com.",
      en: "Yes. He is open to remote roles and 0 to 1 projects. The best way to reach him is jjkondratavicius@gmail.com.",
    },
  },
];

/** Lo que se lee en "Sobre mí". */
export const pageFaq: Qa[] = faq.flatMap(({ q, a, me }) => (me === null ? [] : [me ?? { q, a }]));
