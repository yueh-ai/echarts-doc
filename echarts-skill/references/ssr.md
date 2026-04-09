# Server-Side Rendering (SSR)

Source: https://echarts.apache.org/handbook/en/how-to/cross-platform/server/

ECharts supports server-side rendering for fast first contentful paint or embedding charts in non-JavaScript environments (PDFs, Markdown, emails).

## Solution 1: Server-Side SVG Rendering (v5.3.0+)

Zero-dependency, string-based output. Recommended approach.

```javascript
const echarts = require('echarts');

// Pass null as container — no DOM needed
let chart = echarts.init(null, null, {
  renderer: 'svg',
  ssr: true,
  width: 400,
  height: 300
});

chart.setOption({
  title: { text: 'SSR Chart' },
  xAxis: { type: 'category', data: ['A', 'B', 'C'] },
  yAxis: { type: 'value' },
  series: [{ type: 'bar', data: [10, 20, 30] }]
});

const svgStr = chart.renderToSVGString();
chart.dispose();
// svgStr is a complete <svg> string ready to embed
```

**Key parameters:**
- `ssr: true` — disables animation loops and events
- Must specify explicit `width` and `height`
- Pass `null` as the DOM container

**Advantages:** Compact output, vector sharp, supports initial CSS animation
**Limitations:** No dynamic updates, no tooltip interaction, no legend toggling

## Solution 2: Server-Side Canvas Rendering

Uses the `node-canvas` library for rasterized output.

```javascript
const echarts = require('echarts');
const { createCanvas } = require('canvas');

echarts.setPlatformAPI({
  createCanvas() {
    return createCanvas();
  },
  loadImage(src, onload, onerror) {
    const img = new Image();
    img.onload = onload.bind(img);
    img.onerror = onerror.bind(img);
    img.src = src;
    return img;
  }
});

const canvas = createCanvas(800, 600);
let chart = echarts.init(canvas);
chart.setOption({ /* ... */ });

const buffer = canvas.toBuffer('image/png');
// Write buffer to file or send as response
```

**Advantages:** Works across all platforms
**Disadvantages:** Larger file size, blurs on scaling, no animation

## Client Hydration Strategies

### Strategy A: Lazy-Load Full ECharts
1. Serve SSR-rendered SVG immediately (fast first paint)
2. Load `echarts.js` in background
3. Re-render on client with `animation: 0` (server already animated)
4. Enable interactive components: `tooltip: { show: true }`

### Strategy B: Lightweight Client Runtime (v5.5.0+)
A minimal ~4KB runtime that handles basic interactions without full ECharts.

```html
<div id="chart-container"></div>
<script src="https://cdn.jsdelivr.net/npm/echarts/ssr/client/dist/index.min.js"></script>
<script>
const ssrClient = window['echarts-ssr-client'];
const container = document.getElementById('chart-container');
container.innerHTML = svgStr; // from server

ssrClient.hydrate(container, {
  on: {
    click: (params) => {
      if (params.ssrType === 'legend') {
        // Toggle legend — re-fetch SVG from server with updated state
      }
    }
  }
});
</script>
```

**Supported interactions:** Initial animations, hover highlighting, legend toggling (via server re-render), click events

**Hydrate API:**
```typescript
hydrate(dom: HTMLElement, options: {
  on?: {
    mouseover?: (params: ECSSRClientEventParams) => void,
    mouseout?: (params: ECSSRClientEventParams) => void,
    click?: (params: ECSSRClientEventParams) => void
  }
})

// Event params
{
  type: 'mouseover' | 'mouseout' | 'click',
  ssrType: 'legend' | 'chart',
  seriesIndex?: number,
  dataIndex?: number,
  event: Event
}
```

## Decision Guide

| Solution | Bundle Size | Interaction | Best For |
|----------|------------|-------------|----------|
| Client-side only | Largest | Full | Full interactivity, non-critical load |
| Server SVG only | Small | None | Static charts, PDFs, emails |
| Server Canvas | Large (image) | None | Legacy platforms |
| SVG + lazy full ECharts | Small → Large | Full (delayed) | Fast paint + full interactions |
| SVG + lightweight runtime | Small | Limited | Strict code budgets |
