# ECharts v6 Features & Migration

Source: https://echarts.apache.org/handbook/en/basics/release-note/v6-feature/
Source: https://echarts.apache.org/handbook/en/basics/release-note/v6-upgrade-guide/

## Installation
```bash
npm install echarts@6
```

## New Features

### Dynamic Theme Switching
Switch themes at runtime without dispose/reinitialize:
```javascript
chart.setTheme('dark');
chart.setTheme(themeObject);
```
**Warning:** `setTheme()` discards previous merge-mode `setOption()` calls.

### Dark Mode Auto-Detection
Automatically adapts to system dark/light mode:
```javascript
var chart = echarts.init(dom, 'dark');
// Integrates with system preferences via matchMedia API
```

### New Default Theme
v6 introduces a redesigned default color palette and spacing. To keep v5 styling:
```javascript
import 'echarts/theme/v5';
var chart = echarts.init(dom, 'v5');
```
Or register v5 colors manually:
```javascript
var colorPaletteV5 = ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc'];
echarts.registerTheme('myTheme', { color: colorPaletteV5 });
```
**Note:** `echarts/src/theme/light.ts` from v5 was moved to `echarts/theme/rainbow.js`.

### Chord Chart
New chart type for complex relationship networks and flows:
```javascript
series: [{
  type: 'graph',
  // Chord layout — gradient colors from source/target nodes
  layout: 'chord'
}]
```

### Beeswarm Chart
Distributes overlapping scatter points in honeycomb layout:
```javascript
series: [{
  type: 'scatter',
  jitter: 0.5,           // non-zero enables jittering
  jitterOverlap: false   // false = beeswarm (no overlap)
}]
```

### Scatter Jittering
Random offsets for dense scatter data:
```javascript
series: [{
  type: 'scatter',
  jitter: 0.5,           // non-zero enables jittering
  jitterOverlap: true    // true = allow overlap (simple jitter)
}]
```

### Broken Axis
Display data with large magnitude differences using a torn-paper visual effect:
- Supports click-to-expand functionality
- Fires `axisbreakchanged` event on expand/collapse

### Matrix Coordinate System
Grid-based composition for combining chart types in a table layout:
- Covariance matrices, periodic tables, complex dashboard layouts

### Enhanced Custom Series
- Dynamic registration like built-in series
- Official custom series npm packages via `echarts-custom-series` repository
- New types available: violin, contour, sleep stage, segmented doughnut, bar range, line range

### Label Position Enhancement
Labels support corner positioning relative to coordinate systems via `relativeTo` property.

### Axis Label Optimization
Automatic overflow and overlap prevention for axis labels (enabled by default).

## Breaking Changes (v5 → v6)

### 1. Default Theme Changed
The default color palette and spacing are different. See above for restoring v5 theme.

### 2. Label Position Adjustments
Axis names and labels now prevent overflow and overlapping by default. To disable:
```javascript
// Disable overflow prevention
grid: { outerBoundsMode: 'none' }

// Disable overlap prevention
xAxis: { nameMoveOverlap: false }
yAxis: { nameMoveOverlap: false }
```

### 3. Rich Text Label Inheritance
Rich text styles now inherit from plain label styles by default. Affected properties: `fontStyle`, `fontWeight`, `fontSize`, `fontFamily`, `textShadowColor`, `textShadowBlur`, `textShadowOffsetX`, `textShadowOffsetY`.

To restore v5 behavior:
```javascript
option = {
  richInheritPlainLabel: false  // global or per-component
};
```
