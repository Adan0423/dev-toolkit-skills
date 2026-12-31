# AgentStack · Skills Listas para Usar (`SKILL/`)


[Paletas profesionales: nueva skill y guía de uso](color-palettes.md).

> **65 paquetes listos para usar**: 13 `.skill` y 52 `.zip`.
> [Conciliación fuente/paquetes y variantes](organization-review.md). Las tablas detalladas inferiores conservan el catálogo histórico; consulta el manifiesto para todas las entradas actuales.

> ℹ️ La versión antigua y corrupta `humanizer.zip` fue eliminada; usa **`humanizer-2.9.1.zip`**.

Consulta los [siete paquetes de familias selectivas](family-skills.md).

---

[Marketing profesional: familia y seis paquetes individuales](marketing-skills.md).

[Nuevo paquete de bases de datos y seguridad](database-engineering.md).

## Nuevas adiciones

[`skill-router.zip`](../../SKILL/skill-router.zip) instala el selector dinámico. Consulta
el catálogo JSON del repositorio al invocarse y carga solo las instrucciones de la skill
elegida; no instala especialistas en el proyecto.

Nueva adición Odoo (30 de septiembre de 2026):
[`odoo-specialist.zip`](../../SKILL/odoo-specialist.zip). Skill de desarrollo, configuración,
diagnóstico e integración Odoo, con siete referencias y plantilla de entrega. Reconoce
versión/edición/hosting y preserva procesos/permisos. No es un addon Odoo. Posterior
a los totales históricos del catálogo.

Nueva adición Elementor y WooCommerce (30 de septiembre de 2026):
[`wordpress-elementor-commerce.zip`](../../SKILL/wordpress-elementor-commerce.zip).
Skill instalable para diseño editable con builder/plugins, responsive, modo oscuro,
artículos/productos, configuración y operación MCP/editor/REST/CLI. Incluye siete
referencias y plantilla de entrega. No es un tema/plugin para instalar en WordPress.
Posterior a los totales históricos del catálogo.

Nueva adición WordPress (30 de septiembre de 2026):
[`wordpress-theme-studio.zip`](../../SKILL/wordpress-theme-studio.zip). Skill instalable
para crear temas WordPress con código, aplicar skills de diseño, validar responsive y
modo oscuro y gestionar contenido/configuración. Incluye seis referencias y plantilla
de entrega. Usa MCP/REST/CLI según capacidades reales. Este ZIP contiene un skill;
no es un tema para subir a Apariencia → Temas. Posterior a totales históricos.

[`seo-geo-web.zip`](../../SKILL/seo-geo-web.zip) contiene la carpeta instalable
`seo-geo-web/`, con instrucciones, siete referencias, metadatos del agente y plantilla
de auditoría. Cubre código web de cualquier lenguaje, WordPress/Wix y adaptación a
otros CMS, con acciones verificables y alternativas cuando falte acceso. Investigación
basada en documentación oficial; no garantiza posiciones ni citas de IA.
Esta adición del 30 de septiembre de 2026 es posterior a los totales históricos del catálogo.


## 1. Documentos y Archivos (4)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `pdf.zip` | `.zip` | 22.2 KB | **Manipulación integral de PDFs** | Extracción texto/tablas, OCR de escaneados, unir/dividir, rotar, marcas de agua, generar PDFs, rellenar formularios, cifrar/descifrar, extraer imágenes | Convertir escaneados a buscables, fusionar informes, proteger documentos, automatizar PDFs | Multi-entorno |
| `pptx.zip` | `.zip` | 167.7 KB | **Presentaciones PowerPoint (.pptx/.potx)** | Crear/editar, leer/extraer, combinar/dividir, plantillas, layouts, notas del orador, comentarios | Pitch decks, reportes, formación, slides desde datos | Multi-entorno |
| `word-document-tools.zip` | `.zip` | 250.2 KB | **Documentos Word (.docx/.dotx)** | Crear/leer/editar, buscar/reemplazar, tablas, TOC, encabezados/pies, imágenes, comentarios, tracked changes | Informes, propuestas, contratos, plantillas corporativas | Multi-entorno |
| `xlsx.zip` | `.zip` | 155.7 KB | **Hojas de cálculo (.xlsx/.csv/.tsv)** | Leer/crear/editar, limpieza, fórmulas, formatos, gráficos, validación, transformación de datos desordenados | ETL ligero, reportes, limpieza masiva, análisis tabular | Multi-entorno |

## 2. Documentación y Escritura (5)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `doc-coauthoring.zip` | `.zip` | 6.0 KB | **Coautoría estructurada de docs** | Workflow por fases, decisiones rastreables, revisión por bloques, evita solapes entre autores | Arquitectura, ADRs, runbooks, documentación colaborativa | Multi-entorno |
| `documentation-repository-curator.skill` | `.skill` | 15.4 KB | **Curador de documentación + repo** | Audita el repo **antes de escribir**, detecta stack real desde deps/config, rediseña README veraz, consolida duplicados, marca obsoletos con evidencia | Mejorar README, reducir deuda documental, preparar open-source, sincronizar docs | Multi-entorno (cualquier lenguaje/monorepo) |
| `documentation-repository-curator.zip` | `.zip` | 15.4 KB | *Idéntico* (con referencias) | Mismas funciones | Igual que anterior | Multi-entorno |
| `humanizer-2.9.1.zip` | `.zip` | 23.9 KB | **Humaniza texto IA → natural** | Detecta y corrige patrones de IA (lenguaje inflado, promocional, em dashes, regla de 3, pasiva, relleno) **preservando la información** | Pulir texto IA, editar artículos, reducir "olor a IA", mejorar naturalidad | Multi-entorno |
| `project-readme-documentation.skill` | `.skill` | 5.4 KB | **README basado en evidencia** | Analiza el repo real (no inventa), genera/mejora README con secciones útiles, comandos verificables | Onboarding, documentación inicial, sincronizar README con el estado real | Multi-entorno |

## 3. Currículum Vitae (2)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `cv-harvard-ats.skill` | `.skill` | 13.1 KB | **CV estilo Harvard + ATS** | Logros cuantificados (acción + resultado + métrica), diagnóstico ATS, keywords, estructura Harvard, score | Optimizar CV para ATS, aplicar a roles tech/corporativos, subir tasa de pase de filtros | Multi-entorno |
| `cv-harvard-ats.zip` | `.zip` | 13.8 KB | *Idéntico* + referencias | Igual + consulta offline de `estructura_harvard.md`, `reglas_ats.md`, `formula_logros.md` | Igual | Multi-entorno |

## 4. Design, Frontend y UI (11)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `adaptive-web-ui-stack-architect.skill` | `.skill` | 14.9 KB | **Arquitecto de stack UI — analiza antes de elegir** | Inspecciona el repo primero → elige el stack UI mínimo y coherente (primitivas headless, motor CSS, iconos, animación, design system). Puntúa accesibilidad, rendimiento, mantenibilidad, licencia, compatibilidad | Decidir Tailwind/shadcn/Radix/Motion sin sesgo de moda. Evita sobreingeniería | Web (React/Vue/Svelte/Next/Nuxt/Astro) |
| `adaptive-web-ui-stack-architect.zip` | `.zip` | 14.9 KB | *Idéntico* + scripts y referencias | Incluye `scripts/inspect_frontend_stack.py`, `validate_skill.py` y 8 referencias (scoring-model, decision-engine, migration-safety, catalog...) | Auditoría de stack, validación y decisión guiada | Multi-framework |
| `brand-guidelines.zip` | `.zip` | 5.5 KB | **Aplicar guías de marca (Anthropic)** | Aplica tipografías, paletas, espaciados y tono/voz coherentes a cualquier artefacto | Consistencia de marca, componentes alineados al brand | Web / Docs / UI |
| `canvas-design.zip` | `.zip` | 2.59 MB | **Diseño visual artístico (PNG/PDF)** | Filosofía de diseño intencional, composiciones artísticas/ilustrativas, salida PNG/PDF lista | Posters, hero art, ilustraciones, piezas visuales originales | Multi-entorno |
| `frontend-design.zip` | `.zip` | 7.8 KB | **Dirección estética intencional** | Brief → plan → crítica → código. Transforma UI genérica en distinta: jerarquía, ritmo, color, tipografía | Rediseñar UI, elevar calidad visual, dar identidad propia (no template) | Web (cualquier framework) |
| `tailwindcss-v4-3-expert.skill` | `.skill` | 14.6 KB | **Experto Tailwind CSS v4.3** | Detecta stack/build **antes de tocar código**. Prefiere `@tailwindcss/vite`. CSS-first v4, design tokens, container queries, light/dark/system, responsive continuo, accesibilidad, dependencias mínimas | Migrar a v4, refactor de utilidades, theming robusto, arquitectura de estilos limpia | Vite, Next, Astro, Vue, Svelte, Laravel, etc. |
| `tailwindcss-v4-3-expert.zip` | `.zip` | 19.0 KB | *Idéntico* | Mismas funciones | Igual | Web |
| `theme-factory.zip` | `.zip` | 121.8 KB | **Motor de temas (10 presets)** | Genera/aplica temas coherentes a slides, reportes, landings y HTML. Tokens centralizados, variantes claras/oscuras | Estandarizar paletas/tipografías entre artefactos, crear design tokens | Web / Docs / Presentaciones |
| `web-artifacts-builder.zip` | `.zip` | 30.2 KB | **Artefactos HTML complejos** | Construye UI multi-componente autocontenida (React + Tailwind + shadcn/ui), exportable como HTML standalone | Prototipos interactivos, demos autocontenidas, shareables sin deploy | Web |
| `web-ui-ux-frontend-architect.skill` | `.skill` | 15.3 KB | **Arquitecto Web UI/UX** | Analiza **antes de diseñar**. Estrategia Design-first/Code-first/Hybrid. Reorganiza frontends desordenados en componentes reutilizables. QA Responsive/Visual/Accesibilidad | Landing, SaaS, dashboards, ecom, paneles admin, portafolios, apps web | React/Vue/Angular/Svelte/Next/Nuxt/Laravel/Blade/Django/HTML+JS |
| `web-ui-ux-frontend-architect.zip` | `.zip` | 15.3 KB | *Idéntico* | Mismas funciones | Igual | Multi-framework |

## 5. Aplicaciones de Escritorio (2)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `windows-desktop-ui-ux-engineer.skill` | `.skill` | 19.0 KB | **UI/UX para desktop Windows** | Detecta stack (WinUI 3, WPF, WinForms, .NET MAUI, Electron, Tauri, Flutter Desktop, Qt/QML), analiza antes de diseñar, Design-first/Code-first/Hybrid, Figma opcional, Visual QA iterativo | Crear/rediseñar/modernizar/auditar interfaces de apps desktop | Windows (multi-toolkit) |
| `windows-desktop-ui-ux-engineer.zip` | `.zip` | 19.0 KB | *Idéntico* | Mismas funciones | Igual | Windows |

## 6. Arquitectura, Datos y APIs (7)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `llm-api-development.zip` | `.zip` | 320.6 KB | **Desarrollo con Claude API / Anthropic SDK** | Streaming, tool use, MCP, prompt caching, conteo de tokens, structured outputs, gestión y optimización de prompts | Integrar Claude en apps, agentes, pipelines; optimizar coste/latencia | Python/TS SDK, cualquier app con LLM |
| `mcp-builder.zip` | `.zip` | 42.6 KB | **Servidores MCP** | Guía y desarrollo de servidores Model Context Protocol con tools, resources, prompts; patrones y buenas prácticas | Exponer APIs/datos a agentes LLM vía MCP, integrar servicios externos | Python (FastMCP), Node/TypeScript |
| `modern-software-architect.skill` | `.skill` | 16.4 KB | **Arquitecto de software moderno** | Analiza/reorganiza/moderniza arquitecturas: código limpio, escalabilidad proporcional, bajo acoplamiento, alta cohesión, seguridad, mantenibilidad, observabilidad. Elimina residuos con evidencia. Quality gates | Arquitectura, reorganización de proyecto, limpieza de repo, modularización, base de proyecto profesional | Multi-lenguaje / multi-entorno |
| `modern-software-architect.zip` | `.zip` | 16.4 KB | *Idéntico* | Mismas funciones | Igual | Multi-entorno |
| `scalable-database-architect.skill` | `.skill` | 13.1 KB | **Arquitecto de bases de datos escalables** | Decide relacional vs NoSQL según el proyecto; diseña relaciones, constraints, índices, particiones, funciones, RLS/RBAC, límites, paginación, pooling, observabilidad. **Nunca optimiza a ciegas**: comprende → mide → modifica → verifica | Modelar esquemas, optimizar queries lentas, securizar BDs, preparar para escala | PostgreSQL, MySQL, MongoDB, DynamoDB, etc. |
| `scalable-database-architect.zip` | `.zip` | 13.1 KB | *Idéntico* | Mismas funciones | Igual | Multi-BD |
| `software-project-architect-skill.zip` | `.zip` | 7.8 KB | **Arquitectura global de proyectos** | Estructuras limpias, monolitos, microservicios, monorepos; decisiones de arquitectura a nivel de proyecto | Elegir entre monolith/microservicios/monorepo, estructurar proyectos desde cero | Multi-lenguaje / multi-entorno |

## 7. Auditoría, Seguridad y Corrección (4)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `android-codebase-auditor-refactor.zip` | `.zip` | 15.4 KB | **Auditor + refactor de Android/Kotlin** | Modo AUDIT (read-only) primero: detecta deuda técnica, archivos monolíticos, God Classes, violaciones de arquitectura, almacenamiento sensible inseguro, acoplamiento UI-data. Luego refactoriza incrementalmente preservando comportamiento | Modernizar apps Android, archivos >300 líneas, Compose/ViewModels sobredimensionados | Android (Kotlin, Jetpack) |
| `secure-software-auditor.skill` | `.skill` | 9.8 KB | **Auditoría defensiva de seguridad (OWASP)** | Comprende la arquitectura, clasifica exposición (pública/interna/privada/secreta/sensible), audita, corrige y verifica **sin divulgar credenciales** | Auditoría de seguridad, secure code review, DevSecOps, remediación de vulnerabilidades | Web, APIs, backend, móvil, desktop |
| `secure-software-auditor.zip` | `.zip` | 9.8 KB | *Idéntico* | Mismas funciones | Igual | Multi-entorno |
| `system-correction-skill-pack.zip` | `.zip` | 15.4 KB | **📦 Pack de 4 skills de corrección** | `system-correction-orchestrator` (diagnostica la cadena rota UI→estado→validación→API→auth→lógica→DB→respuesta) + `rbac-database-corrector` + `mcp-integration-corrector` + `role-aware-ui-corrector` | Corregir bugs funcionales end-to-end, no solo el síntoma visible | Web, APIs, móvil, desktop |

## 8. Android y Móvil (5)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `android-camera-engineering.skill` | `.skill` | 9.3 KB | **Ingeniería de cámara Android** | CameraX, Camera2, fotografía computacional, calidad premium, UI/UX de cámara, procesamiento de imagen, IA on-device opcional. HDR, RAW, modo noche, overlays | Diseñar/optimizar apps de cámara, auditar apps de cámara existentes | Android (CameraX/Camera2) |
| `android-modern-ui-expert.zip` | `.zip` | 14.1 KB | **UI moderna de Android** | Kotlin/Jetpack Compose, Material 3 + Material 3 Expressive, layouts adaptativos (móvil/tablet/foldable/desktop), dark mode, edge-to-edge, Navigation 3, accesibilidad, previews, UI tests, KMP | Crear/modernizar/reparar interfaces Android | Android (Kotlin/Compose, KMP) |
| `android-modern-ui-expert-install-ready.zip` | `.zip` | 14.7 KB | *Idéntico* con rutas resueltas en `.agents/skills/` | Mismas funciones, listo para instalar sin reorganizar | Igual | Android |
| `mobile-app-engineering.skill` | `.skill` | 5.4 KB | **Ingeniería de apps móviles** | Expo / React Native, Android nativo (Kotlin/Compose), Kotlin Multiplatform; patrones de arquitectura y build | Apps móviles multiplataforma o nativas | Móvil (RN/Expo/Kotlin/KMP) |
| `scrcpy-mobile-dev.zip` | `.zip` | 9.2 KB | **scrcpy + ADB en Windows** | Detecta dispositivos, espejo/control, lanza apps, USB o Wi-Fi, diagnostica errores de conexión. **Nunca ejecuta scrcpy sin un target ADB válido** | Desarrollo Android en Windows: prueba en dispositivo real, depuración | Android / Windows (ADB+scrcpy) |

## 9. Agentes, Testing y Media (5)

| Paquete | Formato | Tamaño | ¿Qué hace? | Funciones principales | Casos de uso | Entornos |
|---|---|---|---|---|---|---|
| `algorithmic-art.zip` | `.zip` | 19.4 KB | **Arte generativo con p5.js** | Flow fields, sistemas de partículas, geometría generativa | Crear arte algorithmic original, Exploring | p5.js / Web |
| `internal-comms.zip` | `.zip` | 10.6 KB | **Comunicaciones internas** | Status reports, updates, FAQs, incident reports; tono corporativo claro | Reportar estado, comunicar incidencias, FAQs internas | Multi-entorno |
| `skill-creator.skill` | `.skill` | 72.0 KB | **Creación y optimización de skills** | Crea desde cero, edita, mide con evals, optimiza `description` para mejorar disparo (triggering) | Crear nuevas skills, mejorar existentes, medir desempeño | Multi-entorno |
| `slack-gif-creator.zip` | `.zip` | 16.3 KB | **GIFs para Slack** | GIFs animados optimizados para el tamaño/color de Slack | Reacciones, memes, demos en Slack | Slack |
| `webapp-testing.zip` | `.zip` | 10.3 KB | **Testing de web apps** | Playwright, capturas de pantalla, logs de navegador sobre apps locales | QA de apps web, capturas de regresión, depuración visual | Web (Playwright) |

---

## Resumen de Formatos

- **`.skill`** (13): Formato nativo de agente. Preferido para instalar directamente.
- **`.zip`** (33): Contiene carpeta de la skill con `SKILL.md` + `references/` + `scripts/`. Requiere descomprimir.
- **9 skills están en ambos formatos** — elige el que prefieras.
- `system-correction-skill-pack.zip` contiene **4 skills** empaquetadas juntas.
- **Total skills únicas:** 38 (45 archivos, ya que algunas se duplican por formato).
