---
name: section-builder
description: Use when creating or modifying Shopify sections, theme blocks, JSON templates, or metaobject-driven content for Rosaea.
---
# Section / block builder
- File: sections/<kebab-name>.liquid or blocks/<kebab-name>.liquid; one responsibility per file.
- Schema: name, tag, class, settings with defaults, blocks (include {"type":"@app"} if apps may inject), presets.
- Data: metaobjects rosaea.material_facts, test_report, comparison_row, faq_item. Guard output:
  {% if product.metafields.rosaea.material_facts.value %} … {% endif %}
- Markup: semantic HTML, one H2 per section, <th scope> in tables, <details>/<summary> or button+aria-expanded.
- Styles: CSS variables only; scoped by section class; no !important.
- JS: web component in assets/<name>.js, loaded deferred only when the section is present.
- Images: {{ image | image_url: width: 1200 | image_tag: widths: '400,800,1200', sizes: '(min-width: 990px) 50vw, 100vw', loading: 'lazy' }}
- Add to the JSON template in PRD §B9 order. Verify it renders empty-safe.
