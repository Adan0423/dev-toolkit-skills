# Catálogo interactivo y `skill-router`

El catálogo web permite buscar skills por necesidad y categoría. `skill-router` es una skill
que ayuda al agente a elegir qué instrucciones aplicar, en lugar de cargar todos los
especialistas a la vez.

## Explorar el catálogo

Abre el [catálogo de AgentStack](https://adan0423.github.io/dev-toolkit-skills/), filtra
por categoría y copia un prompt para pedirle a tu agente que use una skill. También puedes
revisar el [código del sitio](../../site/) directamente.

## Usar `skill-router`

Instálalo siguiendo la [guía rápida](../install/quickstart.md) y después invócalo con tu
tarea:

```text
Usa $skill-router para resolver esta necesidad: [describe tu tarea]
```

El selector busca la skill más pertinente y orienta al agente para aplicar sus
instrucciones. Si ya sabes cuál necesitas, puedes invocarla directamente por nombre.

## Mantener el catálogo

Las skills fuente viven en `skills/`. Después de cambiar una fuente, regenera el catálogo:

```bash
node scripts/build_site_catalog.js
```

El sitio se publica con GitHub Actions. En la configuración del repositorio, GitHub Pages
debe usar **Source: GitHub Actions**. Para actualizar o empaquetar `skill-router`, consulta
su [fuente](../../skills/meta/skill-router/SKILL.md) y la [guía para contribuir](../contributing.md).
