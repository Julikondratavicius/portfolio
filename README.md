# julikondratavicius

Portfolio de Julián Kondratavicius, AI Product Builder en Rosario, Argentina.

## Desarrollo

```bash
npm install
npm run dev
```

La web usa Next.js (exportación estática), TypeScript y CSS propio en `app/globals.css`, sin librerías de estilos ni de animación. Está en español (`/es`) e inglés (`/en`).

- `content/projects.ts`: todos los proyectos. Cada uno se explica con una frase, un problema, tres pasos y un resultado.
- `content/site.ts`: datos personales, método, experiencia y `waitlist` (la dirección que recibe los mails de "Avisame cuando salga").
- `content/faq.ts`: preguntas y respuestas, también usadas por buscadores y asistentes.
- `lib/palette.ts`: el color de cada proyecto.
- `public/images/screens/`: pantallas, como `<proyecto>-<n>.webp` (1600 px) y `<proyecto>-<n>-s.webp` (800 px).
- `public/og/`: imágenes para compartir, una por página e idioma.

## Publicación

El proyecto se despliega en Vercel desde el repositorio de GitHub de `julikondratavicius`. Los pasos actuales están en [DEPLOY.md](./DEPLOY.md).
