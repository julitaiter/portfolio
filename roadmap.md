# Roadmap — Portfolio de Julián Taiter

**Sitio publicado:** [juliantaiter.dev.ar](https://juliantaiter.dev.ar)  
**Despliegue en Vercel:** [portfolio-pearl-eta-52.vercel.app](https://portfolio-pearl-eta-52.vercel.app)  
**Repositorio:** [julitaiter/portfolio](https://github.com/julitaiter/portfolio)  
**Última actualización:** 2026-12-21

## Objetivo

Construir y mantener un portfolio profesional bilingüe que presente experiencia, proyectos y capacidades técnicas a partir de resultados y problemas resueltos, con contenido administrado mediante JSON y validado con Zod.

> **Convención:** las versiones `v0.x` organizan retrospectivamente iteraciones de desarrollo; no implican que existan tags publicados. Las versiones futuras son propuestas de alcance, sujetas a revisión. La versión `v1.0.0` fue publicada y cuenta con tag y release en GitHub. Las verificaciones de producción aún no confirmadas se registran como seguimiento pospublicación.

## Estado general

| Versión | Alcance | Estado |
| --- | --- | --- |
| `v0.1.0` | Estructura inicial y catálogo bilingüe | Completada localmente |
| `v0.2.0` | Diseño, navegación y accesibilidad | Completada localmente |
| `v0.3.0` | Perfil, contactos y Bondiala | Completada localmente |
| `v0.4.0` | CV descargables ES/EN | Completada localmente |
| `v1.0.0` | Primera publicación, dominio e identidad visual | Publicada y cerrada |
| `v1.0.1` | Analítica y monitorización de rendimiento | Implementada localmente |
| `v1.1.0` | Contenido orientado a resultados | Planificada |
| `v1.2.0` | Asistente basado en FAQ | Backlog |
| `v1.3.0` | Asistente híbrido con IA | Backlog |
| `v1.4.0` | Analítica y optimización de costos | Backlog |
| `v1.5.0` | Mejoras de experiencia y casos de estudio | Backlog |

## Versiones implementadas

### v0.1.0 — Base técnica

- [x] Inicializar Next.js, TypeScript y Tailwind CSS.
- [x] Crear rutas en español (`/es`) e inglés (`/en`).
- [x] Separar contenido y presentación mediante JSON, esquemas Zod y componentes reutilizables.
- [x] Implementar catálogo, filtros y fichas de proyectos generadas desde datos.
- [x] Configurar diseño oscuro, sitemap, metadatos y URLs canónicas.

### v0.2.0 — Diseño y navegación

- [x] Refinar tipografía, espaciado, contraste y diseño responsive.
- [x] Integrar el selector de idioma en el encabezado y conservar rutas equivalentes.
- [x] Mejorar tarjetas, estados de foco y navegación por teclado.
- [x] Verificar vistas en distintos anchos de pantalla.

### v0.3.0 — Contenido profesional

- [x] Refinar el perfil y la experiencia laboral bilingüe.
- [x] Incorporar correo y LinkedIn confirmados.
- [x] Abrir enlaces externos en nuevas pestañas con atributos de seguridad y avisos accesibles.
- [x] Publicar la ficha bilingüe de Bondiala, identificada como MVP local con cobertura parcial.
- [x] Mantener fuera de las rutas públicas los proyectos internos no autorizados.

### v0.4.0 — CV descargables

- [x] Incorporar PDF en español e inglés bajo `public/cv/`.
- [x] Vincular cada idioma con su documento correspondiente.
- [x] Verificar integridad, descarga y disponibilidad HTTP de ambos archivos.

### v1.0.0 — Primera publicación

**Objetivo:** publicar una versión estable y verificable del portfolio.

**Publicación y cierre de la release:** 21/12/2026.  
**Tag:** `v1.0.0`  
**Commit de referencia:** `ea13fbf`  
**Release:** [v1.0.0 — Primera publicación](https://github.com/julitaiter/portfolio/releases/tag/v1.0.0).

- [x] Desplegar en Vercel desde el repositorio de GitHub.
- [x] Configurar `juliantaiter.dev.ar` en dev.ar mediante el CNAME indicado por Vercel.
- [x] Completar la verificación de dominio mediante TXT temporal.
- [x] Comprobar acceso público por HTTPS y redirección de la raíz a `/es`.
- [x] Verificar en producción la portada en español, experiencia, formación, habilidades, proyectos destacados, enlaces de contacto, selector de idioma y presencia del enlace al CV.
- [x] Crear e incorporar los iconos propios con iniciales JT, fondo oscuro y acento turquesa: `app/favicon.ico`, `app/icon.svg` y `app/apple-icon.png` (commit confirmado).
- [x] Verificar localmente lint, typecheck, tests, build, rutas y exclusión de borradores antes del despliegue inicial.

- [x] Crear el tag `v1.0.0` y publicar la release oficial en GitHub (confirmado por el autor).

**Seguimiento pospublicación (verificaciones aún no confirmadas):**

- [ ] Confirmar que el commit de los iconos esté desplegado y verificar el favicon en producción.
- [ ] Comprobar `/en`, catálogo, fichas, filtros, cambio de idioma, enlaces y descarga de ambos CV en producción.
- [ ] Verificar sitemap, canónicas, `hreflang`, accesibilidad básica y responsive en producción.
- [ ] Confirmar en producción que los proyectos internos no autorizados siguen excluidos.

**Alcance público inicial:** Bondiala, Fulbacho v2 y Patitas-Vet, además de perfil, experiencia, formación, contactos y CV bilingües.

**Mantenimiento del dominio:** conservar el CNAME configurado y confirmar el espacio de dev.ar por correo cada tres meses. El TXT de verificación es temporal; no corresponde mantenerlo manualmente.

### v1.0.1 — Analítica y monitorización de rendimiento

- [x] Integrar Vercel Web Analytics para medir visitas y páginas vistas.
- [x] Integrar Vercel Speed Insights para medir el rendimiento de las visitas reales.
- [x] Montar ambos componentes en el layout raíz compartido por español e inglés.
- [ ] Habilitar Web Analytics en el proyecto de Vercel antes del próximo despliegue.
- [ ] Comprobar después del despliegue que el panel de Analytics reciba visitas y que Speed Insights reciba métricas de rendimiento.

## Próximas versiones

### v1.1.0 — Contenido orientado a resultados

**Estado:** próxima versión planificada.

**Objetivo:** presentar mejor el valor profesional de cada proyecto.

- [ ] Revisar los textos con el enfoque **Problema → Solución → Resultado → Tecnologías**.
- [ ] Incorporar desafíos técnicos y resultados verificables en las fichas.
- [ ] Publicar nuevos proyectos personales cuando su información esté validada.
- [ ] Preparar versiones públicas de PYMES, Notificate, Saldos IVA y MUA Reservas **solo con autorización de divulgación**.
- [ ] Mejorar el README del perfil de GitHub con el mismo enfoque.
- [ ] Mantener el stack visible, pero secundario respecto del problema resuelto.

### v1.2.0 — Asistente de portfolio: FAQ

**Objetivo:** permitir consultas sobre experiencia y proyectos sin depender de un LLM.

- [ ] Diseñar una interfaz de preguntas accesible y bilingüe.
- [ ] Crear un banco de preguntas y respuestas en JSON.
- [ ] Resolver preguntas frecuentes y equivalentes con contenido aprobado.
- [ ] Vincular las respuestas con secciones o fichas públicas verificables.
- [ ] Definir respuestas de reserva para preguntas sin evidencia suficiente.

**Restricción:** sin llamadas a modelos de IA en esta versión.

### v1.3.0 — Asistente híbrido con IA

**Objetivo:** responder preguntas libres sobre el portfolio, con fuentes y costos controlados.

- [ ] Incorporar un endpoint del lado del servidor y un proveedor LLM configurable.
- [ ] Usar exclusivamente contenido autorizado y público como contexto.
- [ ] Exigir referencias comprobables y reconocer límites de evidencia.
- [ ] Limitar longitud de entrada y salida, frecuencia de uso y gasto global.
- [ ] Mostrar costo estimado por respuesta cuando pueda calcularse de manera confiable.
- [ ] Proteger secretos, validar entradas y mitigar abuso e inyección de instrucciones.
- [ ] Mantener la FAQ como primera vía de respuesta para reducir consumo.

**Referencia de investigación:** [FranSpatocco/portfolio](https://github.com/FranSpatocco/portfolio). No se asume que su implementación o sus límites de uso hayan sido auditados.

### v1.4.0 — Analítica y optimización

**Objetivo:** mejorar las respuestas y controlar costos sin recopilar información innecesaria.

- [ ] Medir consultas resueltas por FAQ frente a LLM.
- [ ] Registrar estadísticas agregadas y costos aproximados.
- [ ] Identificar preguntas recurrentes y proponer nuevas respuestas aprobadas.
- [ ] Definir minimización, retención y eliminación de datos.
- [ ] Evitar almacenar IP, mensajes completos o datos personales salvo necesidad justificada.
- [ ] Incorporar alertas o límites ante consumo anómalo.

### v1.5.0 — Experiencia y presentación avanzada

**Objetivo:** enriquecer el sitio sin perder su carácter de CV digital.

- [ ] Añadir microinteracciones discretas y compatibles con `prefers-reduced-motion`.
- [ ] Mejorar la exploración de proyectos y sus filtros si el catálogo crece.
- [ ] Ampliar casos de estudio con decisiones de arquitectura y aprendizajes.
- [ ] Evaluar material visual únicamente si se decide abandonar la restricción inicial de «sin imágenes».
- [ ] Revisar rendimiento, accesibilidad y SEO con el sitio publicado.

## Principios transversales

1. **Veracidad:** no inventar métricas, usuarios, resultados, demos, experiencia ni responsabilidades.
2. **Privacidad:** no publicar código, datos, capturas ni detalles internos sin autorización.
3. **Contenido desacoplado:** mantener JSON + Zod como fuente principal de información editorial.
4. **Bilingüismo:** conservar paridad funcional y editorial entre español e inglés.
5. **Accesibilidad:** navegación por teclado, foco visible, contraste y semántica correcta.
6. **Simplicidad:** evitar infraestructura y dependencias nuevas si no aportan valor claro.
7. **Calidad:** ejecutar lint, typecheck, tests, build y verificaciones públicas antes de cada lanzamiento.

## Criterios de publicación

Una versión se considera publicada cuando:

- Los cambios están versionados y desplegados en el entorno previsto.
- Las rutas principales, enlaces y descargas funcionan.
- Las pruebas aplicables pasan y no hay regresiones conocidas sin documentar.
- Las traducciones y metadatos públicos son coherentes.
- No se expone información de proyectos con publicación pendiente.
- El README y este roadmap reflejan el estado real.

## Mantenimiento del roadmap

- Actualizar las casillas y estados **solo después de verificar** el trabajo realizado.
- Registrar cambios significativos en `CHANGELOG.md` cuando se adopte ese archivo.
- Usar tags `vX.Y.Z` para versiones efectivamente publicadas; no crear tags retroactivos sin necesidad.
- Repriorizar las versiones futuras según necesidades reales, sin asumir fechas de entrega.
