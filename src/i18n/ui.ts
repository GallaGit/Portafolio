export const languages = { es: "Español", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "es";

/*
 * BIO: pegar aquí el texto APROBADO (último mensaje largo a Ociel).
 * Solo están las frases de experiencia previa confirmadas; el resto queda
 * marcado como pendiente para no inventar contenido.
 */
export const ui = {
  es: {
    "meta.title": "Ociel Gallardo — AI Engineer · GallaDev",
    "meta.description": "Portafolio de Ociel Gallardo, AI Engineer. Aplicaciones con IA de principio a fin, desde Valencia.",
    "nav.about": "Sobre mí",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",
    "nav.lang": "Idioma",
    "hero.kicker": "Portafolio · GallaDev",
    "hero.title": "AI Engineer",
    "hero.subtitle": "Construyo aplicaciones con IA de principio a fin, desde Valencia.",
    "hero.ctaProjects": "Ver proyectos",
    "hero.ctaContact": "Contacto",
    "about.kicker": "Sobre mí",
    "about.title": "Quién soy",
    "about.short": [
      "Soy Ociel Gallardo, AI Engineer en Valencia. Construyo aplicaciones con IA de principio a fin: agentes y sistemas RAG, los backends y APIs que los sostienen y la interfaz que usa la gente. Me certifiqué como AI Engineer en 4Geeks Academy en noviembre de 2026 y trabajo como autónomo con el nombre GallaDev. Antes de programar pasé más de diez años en Cuba trabajando con personas, y eso se nota en cómo escucho, explico y entrego. Mis proyectos hablan por mí.",
    ],
    "about.more": "Leer más",
    "about.long": [
      "Soy Ociel Gallardo, AI Engineer con base en Valencia. En noviembre de 2026 terminé el programa de AI Engineering de 4Geeks Academy, de 480 horas, y desde agosto trabajo como autónomo con el nombre GallaDev.",
      "Me muevo entre cuatro áreas: IA aplicada (agentes, RAG, trazas y evaluación), backend y datos (Python, APIs, PostgreSQL), frontend (React y TypeScript) y despliegue con contenedores.",
      "En HealthCore, el proyecto del programa, me fusionaron 62 pull requests. Colaboro en el proyecto open source AnythingMCP, con 12 PRs fusionadas, y desarrollo GallaDev Workspace, un CRM para asesorías con demo en vivo.",
      "Antes de programar pasé más de diez años en Cuba en trabajos de cara al público, enseñando y organizando. De ahí me quedan la comunicación clara y la costumbre de entender bien qué necesita el otro antes de construir nada.",
      "Estoy abierto tanto a proyectos freelance como a incorporarme a un equipo, en remoto, en híbrido o presencial en Valencia.",
    ],
    "about.cert": "Certificado AI Engineer (4Geeks Academy, 480 h)",
    "skills.title": "Qué uso",
    "projects.kicker": "Proyectos",
    "projects.title": "Trabajo destacado",
    "projects.featured": "Destacado",
    "projects.collab": "Colaboración",
    "projects.repo": "Repositorio",
    "projects.demo": "Demo",
    "projects.video": "Vídeo",
    "projects.myPrs": "Mis PRs",
    "projects.mergedPrs": "PRs fusionadas",
    "contact.kicker": "Contacto",
    "contact.title": "Hablemos",
    "contact.github": "GitHub",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",
    "footer": "AI Engineer · Valencia.",
  },
  en: {
    "meta.title": "Ociel Gallardo — AI Engineer · GallaDev",
    "meta.description": "Portfolio of Ociel Gallardo, AI Engineer. End-to-end AI applications, from Valencia.",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.lang": "Language",
    "hero.kicker": "Portfolio · GallaDev",
    "hero.title": "AI Engineer",
    "hero.subtitle": "I build AI applications end to end, from Valencia.",
    "hero.ctaProjects": "See projects",
    "hero.ctaContact": "Contact",
    "about.kicker": "About",
    "about.title": "Who I am",
    "about.short": [
      "I'm Ociel Gallardo, an AI Engineer in Valencia. I build AI applications end to end: agents and RAG systems, the backends and APIs that support them, and the interface people use. I earned my AI Engineer certification at 4Geeks Academy in November 2026 and work as a freelancer under the name GallaDev. Before programming I spent more than ten years in Cuba working with people, and it shows in how I listen, explain and deliver. My projects speak for me.",
    ],
    "about.more": "Read more",
    "about.long": [
      "I'm Ociel Gallardo, an AI Engineer based in Valencia. In November 2026 I completed 4Geeks Academy's 480-hour AI Engineering programme, and since August I have worked as a freelancer under the name GallaDev.",
      "I work across four areas: applied AI (agents, RAG, tracing and evaluation), backend and data (Python, APIs, PostgreSQL), frontend (React and TypeScript) and container-based deployment.",
      "On HealthCore, the programme's project, 62 of my pull requests were merged. I contribute to the open-source project AnythingMCP, with 12 merged PRs, and I'm building GallaDev Workspace, a CRM for advisory firms with a live demo.",
      "Before programming I spent more than ten years in Cuba in customer-facing jobs, teaching and organising. That left me with clear communication and the habit of understanding exactly what the other person needs before building anything.",
      "I'm open both to freelance projects and to joining a team, remote, hybrid or on-site in Valencia.",
    ],
    "about.cert": "AI Engineer certificate (4Geeks Academy, 480 h)",
    "skills.title": "What I use",
    "projects.kicker": "Projects",
    "projects.title": "Selected work",
    "projects.featured": "Featured",
    "projects.collab": "Collaboration",
    "projects.repo": "Repository",
    "projects.demo": "Demo",
    "projects.video": "Video",
    "projects.myPrs": "My PRs",
    "projects.mergedPrs": "Merged PRs",
    "contact.kicker": "Contact",
    "contact.title": "Let's talk",
    "contact.github": "GitHub",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",
    "footer": "AI Engineer · Valencia.",
  },
} as const;

export type UiKey = keyof (typeof ui)["es"];

export function useTranslations(lang: Lang) {
  return <K extends UiKey>(key: K): (typeof ui)["es"][K] =>
    (ui[lang][key] ?? ui[defaultLang][key]) as (typeof ui)["es"][K];
}

/** Hueco: URL del certificado. Vacío = oculto. */
export const certificateUrl =
  "https://certificate.4geeks.com/dda8d1348c357372c96a034572b595860c35a1ad";

/**
 * Contacto público. Vacío = oculto (no inventar email/LinkedIn/formulario).
 * GitHub está confirmado en el contexto del portafolio.
 */
export const contactLinks = {
  email: "ociel@galladev.com",
  linkedin: "https://www.linkedin.com/in/ociel-gallardo",
  github: "https://github.com/GallaGit",
} as const;

export function hasContactContent(): boolean {
  return Boolean(contactLinks.email || contactLinks.linkedin || contactLinks.github);
}

export const skills = {
  es: [
    { group: "IA aplicada", items: ["RAG", "Agentes LLM", "MCP", "Embeddings"] },
    { group: "Backend y datos", items: ["Python", "FastAPI", "Supabase / PostgreSQL"] },
    { group: "Frontend", items: ["TypeScript", "React", "Next.js"] },
    { group: "Despliegue", items: ["Docker", "Vercel", "Cloudflare Pages"] },
  ],
  en: [
    { group: "Applied AI", items: ["RAG", "LLM agents", "MCP", "Embeddings"] },
    { group: "Backend & data", items: ["Python", "FastAPI", "Supabase / PostgreSQL"] },
    { group: "Frontend", items: ["TypeScript", "React", "Next.js"] },
    { group: "Deployment", items: ["Docker", "Vercel", "Cloudflare Pages"] },
  ],
} as const;
