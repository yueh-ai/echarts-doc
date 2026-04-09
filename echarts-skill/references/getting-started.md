# Getting Started with Apache ECharts

## Installation

### NPM (Recommended)
```shell
npm install echarts
```

### CDN
Use jsDelivr: `https://www.jsdelivr.com/package/npm/echarts`
Select `dist/echarts.js` and include via script tag.

### Basic HTML Setup
```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <script src="echarts.js"></script>
  </head>
  <body>
    <div id="main" style="width: 600px; height: 400px;"></div>
    <script type="text/javascript">
      var myChart = echarts.init(document.getElementById('main'));
      var option = {
        title: { text: 'ECharts Getting Started Example' },
        tooltip: {},
        legend: { data: ['sales'] },
        xAxis: {
          data: ['Shirts', 'Cardigans', 'Chiffons', 'Pants', 'Heels', 'Socks']
        },
        yAxis: {},
        series: [
          {
            name: 'sales',
            type: 'bar',
            data: [5, 20, 36, 10, 10, 20]
          }
        ]
      };
      myChart.setOption(option);
    </script>
  </body>
</html>
```

## Chart Container and Sizing

### Container Must Have Dimensions
Before calling `echarts.init`, the container must already have width and height.

```html
<div id="main" style="width: 600px; height: 400px;"></div>
<script>
  var myChart = echarts.init(document.getElementById('main'));
</script>
```

### Explicit Size Override
```javascript
var myChart = echarts.init(document.getElementById('main'), null, {
  width: 600,
  height: 400
});
```

### Responsive Resizing
```javascript
// CSS: #main, html, body { width: 100%; } #main { height: 400px; }
var myChart = echarts.init(document.getElementById('main'));
window.addEventListener('resize', function () {
  myChart.resize();
});
```

For container size changes not triggered by window resize (e.g., sidebar toggle), use ResizeObserver:
```javascript
const observer = new ResizeObserver(() => myChart.resize());
observer.observe(document.getElementById('main'));
```

### Explicit Resize Dimensions
```javascript
myChart.resize({ width: 800, height: 400 });
```

### Dispose and Reinitialize (SPA)
When removing container nodes from the DOM (common in SPAs):
```javascript
echartsInstance.dispose();  // when removing the node
// later, when re-adding:
myChart = echarts.init(document.getElementById('main'));
```

## Full Import vs Tree-Shaking

### Full Import (Simple)
```javascript
import * as echarts from 'echarts';
```
This imports everything — all chart types, components, and both renderers.

### Tree-Shaking Import (Optimized)
See `typescript-and-imports.md` for the modular approach that reduces bundle size.
