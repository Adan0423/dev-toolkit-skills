# Contribuir a AgentStack

Esta guía resume cómo mantener las skills y sus catálogos. Para instalarlas como usuario,
consulta la [guía rápida](install/quickstart.md).

## Estructura del repositorio

| Ruta | Propósito |
|---|---|
| `skills/` | Fuentes editables de las skills |
| `SKILL/` | Paquetes `.skill` y `.zip` listos para instalar |
| `prompts/` | Prompts reutilizables en Markdown |
| `site/` | Catálogo web estático |
| `docs/` | Guías e índices del proyecto |

## Crear o actualizar una skill

1. Coloca la fuente en `skills/<categoría>/<nombre>/SKILL.md`.
2. Usa frontmatter con `name` en kebab-case y una `description` precisa con activadores concretos.
3. Mantén las instrucciones generales en `SKILL.md`; mueve guías extensas a `references/`.
4. Evita mencionar proyectos de origen en el nombre o las instrucciones reutilizables.
5. Verifica los enlaces y prueba los casos de uso relevantes antes de empaquetar.

```yaml
---
name: nombre-en-kebab-case
description: "Qué hace y cuándo debe activarse"
---
```

## Generar catálogos y paquetes

Tras cambiar las fuentes, actualiza el catálogo del sitio:

```bash
node scripts/build_site_catalog.js
```

Empaqueta una skill cuando esté lista para distribuirse:

```bash
python scripts/package_skill.py skills/meta/skill-router
python scripts/package_skill.py skills/meta/skill-router --check
```

Usa la ruta de la fuente que hayas modificado; el ejemplo corresponde a `skill-router`.
Actualiza los enlaces de `docs/INDEX.md` cuando agregues una guía y revisa que las rutas
relativas funcionen desde el archivo enlazante.

## Curación y procedencia

- Conserva las fuentes originales en sus proyectos de origen; este repositorio es una biblioteca centralizada.
- Compara las variantes empaquetadas con su fuente antes de reemplazar o eliminar una versión.
- No presentes una revisión estructural como prueba de que todas las skills funcionan en cada plataforma.
- Registra las diferencias relevantes y consulta la [revisión de organización](skills/organization-review.md)
  cuando recuperes o concilies fuentes y paquetes.
