# Portfolio de Julián Taiter

CV digital y catálogo de proyectos en español e inglés. La primera iteración incluye fichas breves de Fulbacho v2 y Patitas-Vet, respaldadas por sus repositorios públicos.

## Desarrollo local

Requiere Node.js 22.13 o superior y npm.

```sh
npm ci
npm run dev
```

Abrí `http://localhost:3000`. La raíz redirige a `/es`. El selector de idioma del encabezado conserva la portada, el catálogo o la ficha equivalente. Los proyectos publicables cuentan con ambos idiomas por validación. Si falta una ficha equivalente, el selector apunta al catálogo del otro idioma en las páginas donde se renderiza el encabezado.

| Comando | Qué comprueba o ejecuta |
| --- | --- |
| `npm run lint` | ESLint, incluidas las reglas de Next.js. |
| `npm run typecheck` | Generación de tipos de rutas y comprobación estricta de TypeScript. |
| `npm test` | Validación editorial, selección de rutas, orden y filtros. |
| `npm run build` | Generación estática y validación de contenidos con Zod. |
| `npm start` | Servidor local del build de producción. |

## Contenido

- `content/profile.json` contiene la presentación y los enlaces de contacto. Cuando estén disponibles los CV autorizados, guardá cada PDF en `public/cv/` y configurá `cv.es` y `cv.en` con sus rutas públicas. El botón se muestra si existe el archivo configurado.
- `content/experience.json`, `content/education.json` y `content/skills.json` contienen experiencia, formación, idiomas y el registro de tecnologías.
- `content/projects.json` contiene las fichas y sus decisiones editoriales. `content/translations/` contiene los textos comunes de la interfaz.
- `lib/` concentra los esquemas, el acceso a los datos, las reglas editoriales y la metadata. `app/` define rutas y `components/` contiene la presentación reutilizable.

### Agregar un proyecto

1. Agregá una entrada a `content/projects.json`. Usá un `id` y un `slug` únicos y estables, un tipo admitido, un estado y categorías del esquema. Usá `unknown` si el estado todavía no está confirmado.
2. Completá `name`, `subtitle`, `summary` y `description` en ambos idiomas. Sumá detalles técnicos y enlaces HTTPS cuando estén verificados. Referenciá las tecnologías por su ID de `skills.json`.
3. Definí `catalogOrder` para el catálogo. Ante un empate se ordena por slug. Para destacar una ficha publicada, usá `featured: true` y un `featuredOrder` positivo y único entre las fichas destacadas publicadas.
4. Tras la revisión editorial, marcá `published: true` y `disclosure: "public"` o `"internal-approved"` según corresponda. Los proyectos profesionales requieren `internal-approved`. Mantené los datos sensibles y los resúmenes internos fuera de este repositorio incluso si la ficha está despublicada.
5. Ejecutá `npm test` y `npm run build`. El siguiente build incorpora la tarjeta, la ficha bilingüe y sus URLs al sitemap sin cambios de JSX.

## Decisiones de esta iteración

Español es el idioma predeterminado. Las rutas usan el segmento estable `projects` y el mismo slug en ambos idiomas. El catálogo aplica filtros combinables en el navegador sobre tarjetas publicables ya localizadas. Los JSON fuente se cargan en el servidor. Tailwind usa tokens CSS y tipografía del sistema. La metadata textual y el sitemap apuntan al dominio previsto `juliantaiter.dev.ar`.

Los comandos de desarrollo y build usan Webpack porque Turbopack falló al cargar una dependencia ESM de Tailwind en Windows.

## Pendientes editoriales

- Confirmar el correo público, la URL de LinkedIn y los PDF del CV en ambos idiomas.
- Revisar el estado y las demos de Fulbacho v2 y Patitas-Vet. El catálogo enlaza a sus repositorios públicos.
- Confirmar el alcance publicable de Bondiala y de los demás proyectos personales. Los sistemas de trabajo requieren autorización explícita antes de incorporar sus fichas. Los borradores privados se mantienen fuera de los datos del sitio.
- Preparar el despliegue en una iteración posterior.
