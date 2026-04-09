# Canvas vs SVG Rendering & Performance

## Choosing a Renderer

ECharts supports both Canvas (default) and SVG renderers since v4.0.

### Canvas Strengths
- Better for **large datasets** (>1000 data points)
- Handles **special effects**: trail animations, heatmap blending
- Good for heat maps, large scatter plots, geo visualizations

### SVG Strengths
- **Lower memory** consumption (critical for mobile)
- **Crisp zoom** without pixelation
- Since v5.3.0: Virtual DOM refactoring improved performance 2-10x
- Better when running **multiple chart instances** on low-end devices

### Decision Guide
| Scenario | Recommended |
|----------|------------|
| General use, good hardware | Either works |
| Mobile / low-end device | SVG |
| Many chart instances on one page | SVG |
| Data > 1000 points | Canvas |
| Special visual effects | Canvas |
| Need crisp scaling/zoom | SVG |

## Implementation

### Full Import (both renderers auto-registered)
```javascript
import * as echarts from 'echarts';
```

### Tree-Shakeable Import
```javascript
import * as echarts from 'echarts/core';
import { SVGRenderer, CanvasRenderer } from 'echarts/renderers';
echarts.use([SVGRenderer, CanvasRenderer]);
// or just one: echarts.use([SVGRenderer]);
```

### Initialization
```javascript
// Canvas (default)
var chart = echarts.init(containerDom);

// SVG
var chart = echarts.init(containerDom, null, { renderer: 'svg' });
```

## Performance Tips

### Large Datasets
- Use `appendData()` for incremental rendering (millions of points)
- Consider `large: true` on series for performance mode
- Use TypedArray for data to reduce memory
- Enable `progressive` rendering for scatter/lines

### General Performance
- Dispose chart instances when no longer needed
- Use `lazyUpdate: true` in setOption for batch updates
- Minimize the number of series when possible
- Use `sampling` option on line charts with many points: `sampling: 'lttb'`

### Server-Side Rendering
Use `echarts.setPlatformAPI()` for Node.js environments:
```javascript
const { createCanvas } = require('canvas');
echarts.setPlatformAPI({
  createCanvas() { return createCanvas(1, 1); }
});
```
