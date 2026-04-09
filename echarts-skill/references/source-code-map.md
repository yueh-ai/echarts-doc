# ECharts Source Code Map

The ECharts v6 source code should be available in the project. Search for it if the path isn't known.

## Directory Structure

```
echarts/
├── src/
│   ├── core/           # Core initialization, scheduler, main echarts.ts
│   ├── chart/          # Chart type implementations (48 subdirs)
│   │   ├── bar/
│   │   ├── line/
│   │   ├── pie/
│   │   ├── scatter/
│   │   ├── radar/
│   │   ├── heatmap/
│   │   ├── treemap/
│   │   ├── graph/
│   │   ├── gauge/
│   │   ├── funnel/
│   │   ├── sankey/
│   │   ├── candlestick/
│   │   ├── boxplot/
│   │   ├── sunburst/
│   │   ├── tree/
│   │   ├── parallel/
│   │   ├── themeRiver/
│   │   ├── pictorialBar/
│   │   ├── effectScatter/
│   │   ├── map/
│   │   ├── custom/
│   │   └── ...
│   ├── component/      # UI components (60 subdirs)
│   │   ├── tooltip/
│   │   ├── legend/
│   │   ├── axis/
│   │   ├── axisPointer/
│   │   ├── dataZoom/
│   │   ├── visualMap/
│   │   ├── toolbox/
│   │   ├── brush/
│   │   ├── title/
│   │   ├── graphic/
│   │   ├── aria/
│   │   ├── dataset/
│   │   ├── timeline/
│   │   ├── markPoint/
│   │   ├── markLine/
│   │   ├── markArea/
│   │   └── ...
│   ├── coord/          # Coordinate systems (22 subdirs)
│   │   ├── cartesian/  # Grid (xAxis/yAxis)
│   │   ├── polar/
│   │   ├── geo/
│   │   ├── radar/
│   │   ├── calendar/
│   │   ├── parallel/
│   │   ├── single/
│   │   └── ...
│   ├── model/          # Data models (Series, Component, Global)
│   ├── data/           # Data processing and transformation
│   ├── visual/         # Visual rendering (aria, styles, symbols)
│   ├── scale/          # Axis scale implementations
│   ├── util/           # Utilities and type definitions
│   ├── renderer/       # Rendering implementations
│   ├── export/         # Public API exports
│   │   ├── option.ts   # All option type exports
│   │   ├── core.ts     # Core API + ComposeOption
│   │   ├── charts.ts   # Chart type registrations
│   │   └── components.ts # Component registrations
│   └── ...
├── dist/               # Built UMD bundles
├── i18n/               # Internationalization (28 languages)
├── theme/              # Predefined themes
├── test/               # 600+ test cases (HTML visual tests)
├── build/              # Build scripts
└── extension-src/      # Extensions (e.g., Baidu Map)
```

## Key Files for Type Information

| What you need | Where to look |
|---------------|--------------|
| All option types | `src/export/option.ts` |
| ComposeOption type | `src/export/core.ts` |
| Series option interfaces | `src/chart/<type>/<Type>Series.ts` |
| Component option interfaces | `src/component/<name>/<Name>Model.ts` |
| Axis types | `src/coord/cartesian/AxisModel.ts` |
| Color/gradient types | `src/util/types.ts` |

## Entry Points (Bundle Variants)

| File | Contents |
|------|----------|
| `echarts.ts` | Standard (canvas + dataset) |
| `echarts.all.ts` | Everything (all renderers + components) |
| `echarts.common.ts` | Common chart types |
| `echarts.simple.ts` | Minimal, manual component installation |
| `echarts.blank.ts` | Blank, no defaults |

## How Chart Types Are Structured

Each chart type typically has:
- `<Type>Series.ts` — Series model with option interface
- `<Type>View.ts` — Rendering logic
- `install.ts` — Registration function
- Supporting files for layout, animation, helpers

Example for bar chart:
```
src/chart/bar/
├── BarSeries.ts      # BarSeriesOption interface
├── BarView.ts        # Rendering
├── install.ts        # echarts.use() registration
├── BaseBarSeries.ts  # Shared base
└── ...
```

## Dependencies
- **zrender 6.0.0** — Low-level canvas/SVG rendering engine
- **tslib 2.3.0** — TypeScript runtime helpers
