# ECharts Top-Level Option Structure

The root configuration object passed to `chart.setOption(option)`.

## Top-Level Properties

### Visual Configuration
- **darkMode** `boolean` — Enable dark mode styling
- **color** `string[]` — Palette colors. v6 has a new default palette; the v5 defaults were `['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc']` (see `v6-changes.md` for migration)
- **backgroundColor** `string | Object` — Chart background. Supports hex, rgba, gradients, patterns
- **textStyle** `Object` — Global font styling
- **blendMode** `string` — Canvas compositing (default: 'source-over')

### Animation
- **animation** `boolean` — Enable animation (default: true)
- **animationDuration** `number | Function` — Duration in ms (default: 1000)
- **animationEasing** `string` — Easing function (default: 'cubicOut')
- **animationDelay** `number | Function` — Delay before animation starts
- **animationThreshold** `number` — Disable animation when element count exceeds this
- **stateAnimation** `Object` — State transition animation config

### Time
- **useUTC** `boolean` — Use UTC for time axes (default: false)

### Responsive Design (Media Queries)
```javascript
option = {
  baseOption: {
    // default config
  },
  media: [
    {
      query: { maxWidth: 500 },
      option: {
        legend: { orient: 'vertical', right: 10, top: 'center' },
        series: [{ center: ['50%', '55%'] }]
      }
    },
    {
      query: { minWidth: 501 },
      option: {
        legend: { orient: 'horizontal' },
        series: [{ center: ['50%', '50%'] }]
      }
    }
  ]
};
```

Query conditions: `minWidth`, `maxWidth`, `minHeight`, `maxHeight`, `minAspectRatio`, `maxAspectRatio`

### Timeline
```javascript
option = {
  timeline: {
    data: ['2015', '2016', '2017'],
    autoPlay: true,
    playInterval: 2000
  },
  options: [
    { title: { text: '2015' }, series: [{ data: [...] }] },
    { title: { text: '2016' }, series: [{ data: [...] }] },
    { title: { text: '2017' }, series: [{ data: [...] }] }
  ]
};
```

## Complete Option Shape

```typescript
interface EChartsOption {
  // Global
  darkMode?: boolean;
  color?: string[];
  backgroundColor?: string | object;
  textStyle?: object;
  animation?: boolean;
  animationDuration?: number;
  animationEasing?: string;
  useUTC?: boolean;

  // Title
  title?: TitleOption | TitleOption[];

  // Coordinate systems
  grid?: GridOption | GridOption[];
  xAxis?: XAxisOption | XAxisOption[];
  yAxis?: YAxisOption | YAxisOption[];
  polar?: PolarOption | PolarOption[];
  radiusAxis?: RadiusAxisOption | RadiusAxisOption[];
  angleAxis?: AngleAxisOption | AngleAxisOption[];
  radar?: RadarOption | RadarOption[];
  geo?: GeoOption | GeoOption[];
  parallel?: ParallelOption | ParallelOption[];
  parallelAxis?: ParallelAxisOption | ParallelAxisOption[];
  calendar?: CalendarOption | CalendarOption[];
  singleAxis?: SingleAxisOption | SingleAxisOption[];

  // Interactive components
  tooltip?: TooltipOption;
  legend?: LegendOption;
  toolbox?: ToolboxOption;
  dataZoom?: DataZoomOption | DataZoomOption[];
  visualMap?: VisualMapOption | VisualMapOption[];
  axisPointer?: AxisPointerOption;
  brush?: BrushOption;

  // Data management
  dataset?: DatasetOption | DatasetOption[];

  // Series (the actual charts)
  series?: SeriesOption | SeriesOption[];

  // Other
  graphic?: GraphicOption | GraphicOption[];
  timeline?: TimelineOption;
  aria?: AriaOption;
  media?: MediaOption[];
}
```

## Color Formats

ECharts supports multiple color formats throughout:
```javascript
// Solid colors
'#c23531'
'rgb(128, 128, 128)'
'rgba(128, 128, 128, 0.5)'

// Linear gradient
{
  type: 'linear',
  x: 0, y: 0, x2: 0, y2: 1,
  colorStops: [
    { offset: 0, color: 'red' },
    { offset: 1, color: 'blue' }
  ]
}

// Radial gradient
{
  type: 'radial',
  x: 0.5, y: 0.5, r: 0.5,
  colorStops: [
    { offset: 0, color: 'red' },
    { offset: 1, color: 'blue' }
  ]
}

// Pattern fill
{
  image: imageObj,  // or HTMLCanvasElement
  repeat: 'repeat'  // 'repeat-x', 'repeat-y', 'no-repeat'
}
```
