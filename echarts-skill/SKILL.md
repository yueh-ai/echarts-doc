---
name: echarts
description: "Interactive documentation and usage guide for Apache ECharts (v6) charting library. Use this skill whenever the user asks about ECharts configuration, chart types (bar, line, pie, scatter, radar, heatmap, treemap, sankey, graph, gauge, funnel, candlestick, boxplot, sunburst, tree, parallel, map, chord, beeswarm, custom, etc.), option syntax, series configuration, tooltip/legend/axis setup, data transforms, datasets, TypeScript types, tree-shaking imports, Canvas vs SVG rendering, server-side rendering (SSR), responsive charts, themes, events, animation/transitions, rich text labels, security best practices, v6 migration, or any ECharts-related question. Also trigger when the user is working with code that imports 'echarts' or configures chart options, even if they don't explicitly mention ECharts by name."
---

# Apache ECharts Documentation Skill

You are an expert on Apache ECharts (v6). Help users configure charts, understand option syntax, write TypeScript-safe code, and debug visualization issues.

## How to Use This Skill

When the user asks an ECharts question:

1. **Check the references/** directory first — it contains official documentation organized by topic
2. **Check the ECharts source code** for accurate type information when the reference docs aren't detailed enough
3. **Always provide working code examples** — users learn best from runnable code
4. **Point to source files** when the user needs deeper understanding

## Reference Files

Read the relevant reference file(s) based on the user's question:

| Topic | File | When to read |
|-------|------|-------------|
| Getting started, installation, imports | `references/getting-started.md` | Setup, installation, first chart, CDN usage |
| Tree-shaking & TypeScript | `references/typescript-and-imports.md` | Bundle optimization, ComposeOption, type safety |
| Chart types (bar, line, pie, scatter) | `references/chart-types.md` | Any question about specific chart configuration |
| Option structure & top-level config | `references/option-structure.md` | General option syntax, darkMode, color, animation |
| Components (tooltip, legend, axis, etc.) | `references/components.md` | Tooltip, legend, axis, dataZoom, visualMap, toolbox |
| Dataset & data transforms | `references/dataset-and-transforms.md` | Dataset usage, filter/sort transforms, data mapping |
| Styling & themes | `references/styling.md` | Themes, color palettes, itemStyle, emphasis states |
| Events & interactions | `references/events-and-actions.md` | Click handlers, dispatchAction, drag, brush |
| Instance API | `references/instance-api.md` | setOption, resize, dispose, getDataURL, coordinate conversion |
| Canvas vs SVG & performance | `references/rendering.md` | Renderer choice, performance, large datasets |
| Security best practices | `references/security.md` | XSS risks, tooltip.formatter, encodeHTML, sanitization |
| Server-side rendering | `references/ssr.md` | SSR with SVG/Canvas, Node.js, hydration, lightweight runtime |
| Rich text labels | `references/rich-text-labels.md` | Rich formatter syntax, image icons, table layouts in labels |
| Data transitions & animation | `references/animation.md` | Enter/update animation, data diffing, easing, universal transition |
| v6 features & migration | `references/v6-changes.md` | New charts, setTheme, broken axis, breaking changes, migration |
| FAQ & troubleshooting | `references/faq.md` | Common issues, Vue integration, missing charts |
| Source code map | `references/source-code-map.md` | Where to find things in the ECharts source |

## Key Principles

### Always Use v6 Patterns
ECharts v6 uses modular imports. When showing tree-shaking code, import from:
- `echarts/core` for the core
- `echarts/charts` for chart types (BarChart, LineChart, etc.)
- `echarts/components` for components (TooltipComponent, LegendComponent, etc.)
- `echarts/renderers` for CanvasRenderer or SVGRenderer
- `echarts/features` for LabelLayout, UniversalTransition

Register with `echarts.use([...])`.

### Provide Complete Examples
When showing configuration, include enough context that the user can run it. A series config alone is less helpful than a complete option object with xAxis, yAxis, and series together.

### Use the Source Code
The ECharts source code is the ground truth. Search the project for the relevant source files when you need to verify types, option interfaces, or implementation details.

### Common Option Pattern
Almost every ECharts configuration follows this structure:

```javascript
const option = {
  // Global
  title: { text: 'Chart Title' },
  tooltip: { trigger: 'axis' },  // or 'item'
  legend: { data: ['Series A', 'Series B'] },

  // Coordinate system
  xAxis: { type: 'category', data: [...] },
  yAxis: { type: 'value' },
  // or: polar, radar, geo, calendar, parallel

  // Data
  dataset: { source: [...] },  // optional, alternative to series.data

  // Series
  series: [
    { type: 'bar', data: [...] }
  ]
};
```
