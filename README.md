# PortfolioRB — Rodrigo Brun

Portfolio profesional independiente. Repositorio público: https://github.com/RodrigoBrun/PortfolioRB. El sitio no se ha desplegado y no se modificó ATRY Turnos.

## Desarrollo

Node.js 22. `npm install`, `npm run dev -- --port 4173`.

Vista previa de revisión: http://127.0.0.1:4188/ (puerto exclusivo). Las pruebas usan 4173.

`npm run build` comprueba TypeScript y genera `dist/`.
`npm test` ejecuta Playwright en Chromium, Firefox y WebKit (requiere `npx playwright install`).

## Arquitectura

- `src/content.ts`: perfil, proyectos, casos, experiencia y traducciones ES/EN.
- `src/main.ts`: composición semántica, navegación, diálogos accesibles, Command Center, IAtry y acciones.
- `src/scene.ts`: escena Three.js cargada mediante import dinámico; metal, reflejos, respuesta al cursor y al scroll, pausa y reduced motion. Limpieza explícita de recursos al cambiar idioma.
- `src/style.css`: tokens por función, movimiento, temas y composiciones adaptables.
- `public/assets/`: capturas reales de los sitios y recursos originales autorizados de ATRY.
- `public/cv-es.pdf`, `public/cv-en.pdf`: CV preparados a partir de los datos facilitados, una página A4 cada uno. HTML editable disponible en el mismo directorio.
- `tests/`: pruebas de anchos, traducción, persistencia, acciones, IAtry, casos y descargas.

Sin backend, credenciales, cookies de seguimiento, APIs generativas ni envío de conversaciones. Idioma y tema persisten en localStorage. IAtry usa reconocimiento local de intenciones y respuestas estructuradas; las acciones se presentan como botones explícitos. La conversación vive solamente en memoria y se reinicia al cambiar idioma.

## Contenido y fuentes

ATRY Turnos fue inspeccionado en una copia de solo lectura del repositorio público, commit `040733df37e3f5c0e4809c457348fdfb39806045`. Se verificaron README, frontend React/TypeScript, módulos de finanzas, calendario y componentes IAtry. Se reutilizan su emblema original y capturas públicas de la landing; la lógica operativa del SaaS no se importa al portfolio. No se copiaron credenciales, clientes ni bases de datos.

Capturas del resto de los proyectos tomadas de sus sitios públicos el 4 de diciembre de 2026. La composición tipográfica de Escoge tu propia aventura es una portada editorial, no una interfaz ficticia del producto. Su stack procede del pedido. No se atribuyen tecnologías no verificadas al resto de los proyectos.

## Decisiones de diseño

Paleta: papel #fafafa, superficie #ffffff, tinta #080808, texto secundario #616166, plata #dedee1; equivalentes oscuros definidos como tokens. Tipografía sans serif de sistema, sin solicitudes externas de fuentes. Nombre a gran escala y objeto metálico como firma, con navegación convencional y contenido editorial. Composiciones alternadas para productos, evitando seis tarjetas iguales. El móvil reordena la portada y simplifica la perspectiva.

Se eligió Vite + TypeScript para interacciones locales y Three.js para el objeto 3D. Astro, React Islands, GSAP, Motion y Lenis se evaluaron pero no se añadieron: este alcance no requiere hidratación de framework, múltiples motores o sustitución del scroll nativo. Lucide suministra iconos profesionales (ISC); Three.js utiliza MIT. No hay componentes de pago.

Referencias revisadas: Dennis Snellenberg (escala y ritmo), Rauno Freiberg (feedback y consistencia), Eric Huguenin (presentación editorial), Awwwards (portfolio Dennis Snellenberg), Codrops (materiales y narrativa), Motion, Animate UI y React Bits (interacción). No se copió código de esas galerías.

- https://dennissnellenberg.com/
- https://rauno.me/
- https://erichuguenin.com/en/
- https://www.awwwards.com/sites/dennis-snellenberg
- https://tympanus.net/codrops/
- https://motion.dev/
- https://animate-ui.com/
- https://reactbits.dev/
- https://lucide.dev/license
- https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md

## Verificación y límites

Se verificaron 320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920 y 2560 px en Chromium y WebKit. Capturas completas inspeccionadas, incluidas composiciones móviles, escritorio y tema oscuro. Sin overflow horizontal ni imágenes rotas en esos anchos; sin errores JavaScript en los escenarios responsive.

Axe WCAG A/AA: cero infracciones en la página principal clara y oscura y en los paneles móviles de casos, comandos, reclutadores e IAtry. Esto no sustituye una auditoría manual con lectores de pantalla. Semántica, foco visible, diálogos nativos, Escape, navegación por teclado, regiones vivas y reduced motion revisados con las skills Apple Design, Frontend Design y Web Design Guidelines. Los controles habituales tienen un área mínima de 44px.

Firefox se descargó y se intentó ejecutar tres veces (perfil temporal, /private/tmp y perfil explícito local). El ejecutable falla antes de cargar la página con “Could not find profile folder”. No se afirma compatibilidad probada con Firefox. WebKit automatizado no equivale a una prueba física de iPhone; teclado virtual y VoiceOver requieren validación en dispositivo real.

La identidad y la arquitectura del portfolio son originales; las capturas se conservan con sus colores de producto. Los metadatos de origen absoluto y canonical deberán configurarse al elegir dominio y autorizar publicación.

## Interacciones de botones

Los CTA anticipan su acción mediante textos alternativos en hover y foco de teclado, traducidos a ES/EN. Ejemplos: Contactar → Hablemos; Descargar CV → Llevate mi perfil; Ver caso de estudio → Conocé el proceso. El nombre accesible conserva la acción original. Las dos frases reservan el ancho necesario para evitar saltos.
