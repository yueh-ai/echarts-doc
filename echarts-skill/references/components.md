# ECharts Components Reference

## Tooltip

### Trigger Types
```javascript
// Item trigger (default for pie, scatter, etc.)
tooltip: { trigger: 'item' }

// Axis trigger (best for line, bar)
tooltip: { trigger: 'axis' }

// No trigger (manual via dispatchAction)
tooltip: { trigger: 'none' }
```

### Common Configuration
```javascript
tooltip: {
  trigger: 'axis',
  axisPointer: { type: 'cross' },  // 'line', 'shadow', 'cross', 'none'
  formatter: '{b}: {c}',  // string template or function
  backgroundColor: 'rgba(50,50,50,0.7)',
  borderColor: '#333',
  textStyle: { color: '#fff' },
  confine: true,  // keep tooltip within chart container
  position: 'top'  // or function(point, params, dom, rect, size)
}
```

### Formatter Patterns
```javascript
// String template
formatter: '{a} <br/>{b}: {c} ({d}%)'
// {a} = series name, {b} = data name, {c} = value, {d} = percentage (pie)

// Function
formatter: function (params) {
  return params.seriesName + ': ' + params.value;
}

// For axis trigger, params is an array:
formatter: function (params) {
  var result = params[0].name + '<br/>';
  params.forEach(function (item) {
    result += item.marker + item.seriesName + ': ' + item.value + '<br/>';
  });
  return result;
}
```

## Legend

```javascript
legend: {
  type: 'plain',       // or 'scroll' for many items
  orient: 'horizontal', // or 'vertical'
  left: 'center',
  top: 'top',
  data: ['Series A', 'Series B'],
  selected: { 'Series A': true, 'Series B': false },  // default visibility
  icon: 'circle',      // 'rect', 'roundRect', 'triangle', 'diamond', 'pin', 'arrow', 'none'
  textStyle: { color: '#333' },
  // For scrollable legend:
  // type: 'scroll', right: 10, top: 20, bottom: 20
}
```

### Custom Legend Icons Per Item
```javascript
legend: {
  data: [
    { name: 'Line Data', icon: 'circle' },
    { name: 'Bar Data', icon: 'rect' }
  ]
}
```

## Axis (xAxis / yAxis)

### Axis Types
- `'value'` — numeric continuous axis (default for yAxis)
- `'category'` — discrete categories
- `'time'` — time series (auto-formats dates)
- `'log'` — logarithmic scale

```javascript
xAxis: {
  type: 'category',
  data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  name: 'Day',
  nameLocation: 'middle',
  nameGap: 30,
  axisLine: { show: true, lineStyle: { color: '#333' } },
  axisTick: { show: true, length: 6 },
  axisLabel: {
    formatter: '{value} kg',
    rotate: 45,
    interval: 0,  // show all labels
    showMinLabel: true,
    showMaxLabel: true
  },
  splitLine: { show: false }
}
```

### Multiple Axes
```javascript
yAxis: [
  { type: 'value', name: 'Quantity', position: 'left' },
  { type: 'value', name: 'Price', position: 'right' }
],
series: [
  { type: 'bar', yAxisIndex: 0, data: [...] },
  { type: 'line', yAxisIndex: 1, data: [...] }
]
```

## Grid
Defines the rectangular area for Cartesian charts.
```javascript
grid: {
  left: '10%',    // or pixel value
  right: '10%',
  top: 60,
  bottom: 60,
  containLabel: true  // include axis labels in grid area
}
```

Multiple grids for multi-chart layout:
```javascript
grid: [
  { left: '10%', right: '55%', top: '10%', bottom: '10%' },
  { left: '55%', right: '10%', top: '10%', bottom: '10%' }
],
xAxis: [
  { gridIndex: 0, data: [...] },
  { gridIndex: 1, data: [...] }
],
yAxis: [
  { gridIndex: 0 },
  { gridIndex: 1 }
]
```

## DataZoom

### Slider (external)
```javascript
dataZoom: [
  { type: 'slider', xAxisIndex: 0, start: 0, end: 50 }
]
```

### Inside (scroll/pinch zoom)
```javascript
dataZoom: [
  { type: 'inside', xAxisIndex: 0 }
]
```

### Both together
```javascript
dataZoom: [
  { type: 'slider', xAxisIndex: 0, start: 10, end: 90 },
  { type: 'inside', xAxisIndex: 0 }
]
```

## VisualMap

### Continuous
```javascript
visualMap: {
  type: 'continuous',
  min: 0,
  max: 100,
  inRange: { color: ['#50a3ba', '#eac736', '#d94e5d'] },
  calculable: true  // draggable range handles
}
```

### Piecewise
```javascript
visualMap: {
  type: 'piecewise',
  pieces: [
    { min: 0, max: 50, label: 'Low', color: 'green' },
    { min: 50, max: 100, label: 'High', color: 'red' }
  ]
}
```

## Title
```javascript
title: {
  text: 'Main Title',
  subtext: 'Subtitle text',
  left: 'center',
  textStyle: { fontSize: 18, fontWeight: 'bold' },
  subtextStyle: { fontSize: 12, color: '#aaa' }
}
```

## Toolbox
```javascript
toolbox: {
  feature: {
    saveAsImage: {},       // download as image
    dataZoom: {},          // zoom tool
    dataView: {},          // raw data view
    restore: {},           // reset
    magicType: { type: ['line', 'bar'] }  // switch chart type
  }
}
```

## MarkPoint / MarkLine / MarkArea
```javascript
series: [{
  type: 'line',
  data: [...],
  markPoint: {
    data: [
      { type: 'max', name: 'Max' },
      { type: 'min', name: 'Min' },
      { coord: [5, 200], name: 'Custom' }
    ]
  },
  markLine: {
    data: [
      { type: 'average', name: 'Average' },
      { yAxis: 150 }  // horizontal line at y=150
    ]
  },
  markArea: {
    data: [
      [{ xAxis: 'Mon' }, { xAxis: 'Wed' }]  // shade Mon to Wed
    ]
  }
}]
```

## Graphic (Custom Drawing)
```javascript
graphic: {
  elements: [{
    type: 'text',
    left: 'center',
    top: 'center',
    style: {
      text: 'Watermark',
      fontSize: 80,
      fill: 'rgba(0,0,0,0.1)'
    }
  }]
}
```

## Aria (Accessibility)
```javascript
aria: {
  show: true,
  decal: { show: true }  // pattern fills for color-blind users
}
```

## Source Code Locations
- Components: `src/component/<name>/`
- Tooltip: `src/component/tooltip/`
- Legend: `src/component/legend/`
- Axis: `src/component/axis/`
- DataZoom: `src/component/dataZoom/`
