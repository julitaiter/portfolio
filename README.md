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
| `npm test` | Validación editorial, selección de rutas, filtros, contactos y CV por idioma. |
| `npm run build` | Generación estática y validación de contenidos con Zod. |
| `npm run test:public` | Tras el build, comprueba por HTTP las rutas, los enlaces renderizados, el sitemap y la exclusión de borradores en los artefactos públicos. |
| `npm start` | Servidor local del build de producción. |

## Contenido

- `content/profile.json` contiene la presentación y los enlaces de contacto y CV.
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

## Contacto y CV

GitHub, LinkedIn y el correo público están configurados en `content/profile.json`. Para actualizar un contacto, verificá el destino y el permiso de publicación antes de cambiar su valor en `links`. Si falta confirmación, omití la clave.

Los enlaces web externos de contacto y de proyectos abren en una pestaña nueva y lo anuncian a lectores de pantalla. El correo usa `mailto:`. La navegación interna y las descargas del CV conservan su comportamiento habitual.

Faltan los dos PDF autorizados. Incorporalos con estas rutas y activá cada idioma por separado.

| Idioma | Archivo en el repositorio | Campo y destino público |
| --- | --- | --- |
| Español | `public/cv/julian-taiter-es.pdf` | `cv.es` → `/cv/julian-taiter-es.pdf` |
| Inglés | `public/cv/julian-taiter-en.pdf` | `cv.en` → `/cv/julian-taiter-en.pdf` |

El enlace aparece únicamente si está configurado y el archivo correspondiente tiene encabezado PDF. Antes de activar una descarga, abrí el documento para comprobar que esté completo, corresponda al idioma y contenga datos vigentes y autorizados. Ejecutá `npm run build` y `npm run test:public` para comprobar el enlace y la respuesta HTTP.

## Pendientes editoriales

- Revisar el estado y las demos de Fulbacho v2 y Patitas-Vet. El catálogo enlaza a sus repositorios públicos.
- La ficha descriptiva bilingüe de Bondiala está autorizada y se genera en el catálogo y los destacados como MVP local con cobertura parcial. La ficha consiste en texto editorial. Cualquier demo, repositorio, captura o material cartográfico requiere su propia revisión antes de incorporarse.
- Confirmar el alcance publicable de los demás proyectos personales. Los sistemas de trabajo requieren autorización explícita antes de incorporar sus fichas. El material sensible y los resúmenes internos se mantienen fuera del repositorio.
- Preparar el despliegue en una iteración posterior.
