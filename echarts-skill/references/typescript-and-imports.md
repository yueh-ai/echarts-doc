# TypeScript & Tree-Shaking Imports

## Tree-Shakeable Bundle

Import only what you need to minimize bundle size:

```javascript
import * as echarts from 'echarts/core';

// Chart types
import { BarChart } from 'echarts/charts';

// Components
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent
} from 'echarts/components';

// Features
import { LabelLayout, UniversalTransition } from 'echarts/features';

// Renderer (MUST choose at least one)
import { CanvasRenderer } from 'echarts/renderers';
// or: import { SVGRenderer } from 'echarts/renderers';

// Register everything
echarts.use([
  BarChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer
]);
```

**Important:** The tree-shakeable interface does NOT include any renderer by default. You must import and register either `CanvasRenderer` or `SVGRenderer`.

## Available Imports

### From `echarts/charts`
BarChart, LineChart, PieChart, ScatterChart, RadarChart, MapChart, TreeChart, TreemapChart, GraphChart, GaugeChart, FunnelChart, ParallelChart, SankeyChart, BoxplotChart, CandlestickChart, EffectScatterChart, LinesChart, HeatmapChart, PictorialBarChart, ThemeRiverChart, SunburstChart, CustomChart

### From `echarts/components`
TitleComponent, TooltipComponent, GridComponent, LegendComponent, DataZoomComponent, DataZoomInsideComponent, DataZoomSliderComponent, VisualMapComponent, VisualMapContinuousComponent, VisualMapPiecewiseComponent, AriaComponent, ToolboxComponent, BrushComponent, CalendarComponent, DatasetComponent, TransformComponent, GeoComponent, ParallelComponent, PolarComponent, RadarComponent, SingleAxisComponent, TimelineComponent, MarkPointComponent, MarkLineComponent, MarkAreaComponent, GraphicComponent, AxisPointerComponent

### From `echarts/features`
LabelLayout, UniversalTransition

### From `echarts/renderers`
CanvasRenderer, SVGRenderer

## TypeScript Type Safety with ComposeOption

Create a minimal, strict option type that only includes what you've registered:

```typescript
import * as echarts from 'echarts/core';
import { BarChart, LineChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent
} from 'echarts/components';
import { LabelLayout, UniversalTransition } from 'echarts/features';
import { CanvasRenderer } from 'echarts/renderers';

// Import type definitions
import type { BarSeriesOption, LineSeriesOption } from 'echarts/charts';
import type {
  TitleComponentOption,
  TooltipComponentOption,
  GridComponentOption,
  DatasetComponentOption
} from 'echarts/components';
import type { ComposeOption } from 'echarts/core';

// Compose your option type
type ECOption = ComposeOption<
  | BarSeriesOption
  | LineSeriesOption
  | TitleComponentOption
  | TooltipComponentOption
  | GridComponentOption
  | DatasetComponentOption
>;

// Register
echarts.use([
  BarChart,
  LineChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer
]);

// Use with type checking
const option: ECOption = {
  title: { text: 'My Chart' },
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: ['A', 'B', 'C'] },
  yAxis: { type: 'value' },
  series: [{ type: 'bar', data: [1, 2, 3] }]
};
```

This gives you strict validation — TypeScript will error if you use options for components you haven't registered.

## Source Code References
- Type exports: `src/export/option.ts`
- ComposeOption definition: `src/export/core.ts`
- Chart type registrations: `src/export/charts.ts`
- Component registrations: `src/export/components.ts`
