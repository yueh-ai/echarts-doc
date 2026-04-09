# ECharts Chart Types Reference

ECharts supports 23+ chart types. Each is configured as a series with `type: '<chartType>'`.

## Bar Chart
```javascript
option = {
  xAxis: { data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  yAxis: {},
  series: [{ type: 'bar', data: [23, 24, 18, 25, 27, 28, 25] }]
};
```

**Multi-series:** Add more series objects. Bars group side by side automatically.

**Key options:**
- `barWidth` — bar width (px or percentage)
- `barMaxWidth`, `barMinHeight` — size constraints
- `barGap` — gap between bars in same category (% of bar width)
- `barCategoryGap` — gap between categories
- `stack` — stack name (bars with same stack name stack)
- `showBackground: true` + `backgroundStyle` — bar backgrounds
- `itemStyle` — color, borderColor, borderWidth, borderRadius, shadow

**Stacked bar:**
```javascript
series: [
  { type: 'bar', stack: 'total', data: [10, 20, 30] },
  { type: 'bar', stack: 'total', data: [15, 25, 35] }
]
```

## Line Chart
```javascript
option = {
  xAxis: { type: 'category', data: ['A', 'B', 'C'] },
  yAxis: { type: 'value' },
  series: [{ type: 'line', data: [120, 200, 150] }]
};
```

**Key options:**
- `smooth: true` — smooth curves
- `areaStyle: {}` — area fill under line
- `stack` — stacked area chart
- `step: 'start' | 'middle' | 'end'` — step line
- `lineStyle` — color, width, type ('solid', 'dashed', 'dotted')
- `symbol`, `symbolSize` — data point markers
- Missing data: use `'-'` to create gaps in the line

**Cartesian scatter-style line (two value axes):**
```javascript
series: [{ type: 'line', data: [[20, 120], [50, 200], [40, 50]] }]
```

## Pie Chart
No axes required. Data has name + value.
```javascript
option = {
  series: [{
    type: 'pie',
    data: [
      { value: 335, name: 'Direct' },
      { value: 234, name: 'Union Ad' },
      { value: 1548, name: 'Search Engine' }
    ]
  }]
};
```

**Key options:**
- `radius: '50%'` or `radius: ['40%', '70%']` (donut)
- `roseType: 'radius' | 'area'` — rose/nightingale chart
- `label.formatter` — label content
- `stillShowZeroSum: false` — hide when all values are 0
- `center: ['50%', '50%']` — position

**Donut chart:**
```javascript
series: [{
  type: 'pie',
  radius: ['40%', '70%'],
  data: [...]
}]
```

## Scatter Chart
```javascript
option = {
  xAxis: {},
  yAxis: {},
  series: [{
    type: 'scatter',
    data: [[10, 5], [0, 8], [6, 10], [2, 12], [8, 9]]
  }]
};
```

**Key options:**
- `symbolSize` — number, array [w,h], or function(value) => size
- `symbol` — 'circle', 'rect', 'roundRect', 'triangle', 'diamond', 'pin', 'arrow', 'image://url', 'path://svgPath'
- `itemStyle` — color, shadow, opacity

**Bubble chart** (size mapped to 3rd dimension):
```javascript
series: [{
  type: 'scatter',
  data: [[10, 5, 100], [0, 8, 50]],  // [x, y, size]
  symbolSize: function(data) { return Math.sqrt(data[2]) / 5; }
}]
```

## Radar Chart
Requires a radar coordinate system.
```javascript
option = {
  radar: {
    indicator: [
      { name: 'Sales', max: 6500 },
      { name: 'Admin', max: 16000 },
      { name: 'IT', max: 30000 },
      { name: 'Support', max: 38000 },
      { name: 'Dev', max: 52000 },
      { name: 'Marketing', max: 25000 }
    ]
  },
  series: [{
    type: 'radar',
    data: [
      { value: [4200, 3000, 20000, 35000, 50000, 18000], name: 'Budget' },
      { value: [5000, 14000, 28000, 26000, 42000, 21000], name: 'Spending' }
    ]
  }]
};
```

## Heatmap
```javascript
option = {
  xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed'] },
  yAxis: { type: 'category', data: ['Morning', 'Afternoon', 'Evening'] },
  visualMap: { min: 0, max: 10 },
  series: [{
    type: 'heatmap',
    data: [[0, 0, 5], [0, 1, 1], [1, 0, 3], [1, 1, 8], [2, 0, 7], [2, 1, 2]],
    // data format: [xIndex, yIndex, value]
  }]
};
```

## Treemap
```javascript
option = {
  series: [{
    type: 'treemap',
    data: [
      { name: 'Category A', value: 100, children: [
        { name: 'Sub A1', value: 60 },
        { name: 'Sub A2', value: 40 }
      ]},
      { name: 'Category B', value: 80 }
    ]
  }]
};
```

## Sunburst
```javascript
option = {
  series: [{
    type: 'sunburst',
    data: [
      { name: 'A', children: [
        { name: 'A1', value: 10 },
        { name: 'A2', value: 20 }
      ]},
      { name: 'B', value: 30 }
    ],
    radius: [0, '90%']
  }]
};
```

## Graph (Network)
```javascript
option = {
  series: [{
    type: 'graph',
    layout: 'force',  // or 'circular', 'none'
    data: [
      { name: 'Node 1', symbolSize: 50 },
      { name: 'Node 2', symbolSize: 30 }
    ],
    links: [
      { source: 'Node 1', target: 'Node 2' }
    ],
    force: { repulsion: 1000 }
  }]
};
```

## Sankey
```javascript
option = {
  series: [{
    type: 'sankey',
    data: [
      { name: 'a' }, { name: 'b' }, { name: 'c' }
    ],
    links: [
      { source: 'a', target: 'b', value: 5 },
      { source: 'a', target: 'c', value: 3 }
    ]
  }]
};
```

## Gauge
```javascript
option = {
  series: [{
    type: 'gauge',
    data: [{ value: 50, name: 'Score' }],
    detail: { formatter: '{value}%' },
    axisLine: { lineStyle: { width: 10 } }
  }]
};
```

## Funnel
```javascript
option = {
  series: [{
    type: 'funnel',
    data: [
      { value: 100, name: 'Visit' },
      { value: 80, name: 'Inquiry' },
      { value: 60, name: 'Order' },
      { value: 40, name: 'Click' },
      { value: 20, name: 'Show' }
    ]
  }]
};
```

## Candlestick
```javascript
option = {
  xAxis: { data: ['2017-10-24', '2017-10-25', '2017-10-26'] },
  yAxis: {},
  series: [{
    type: 'candlestick',
    data: [
      [20, 34, 10, 38],  // [open, close, lowest, highest]
      [40, 35, 30, 50],
      [31, 38, 33, 44]
    ]
  }]
};
```

## Boxplot
```javascript
option = {
  xAxis: { type: 'category', data: ['Group A', 'Group B'] },
  yAxis: { type: 'value' },
  series: [{
    type: 'boxplot',
    data: [
      [655, 850, 940, 980, 1175],  // [min, Q1, median, Q3, max]
      [672, 780, 840, 900, 1070]
    ]
  }]
};
```

## Tree
```javascript
option = {
  series: [{
    type: 'tree',
    data: [{
      name: 'Root',
      children: [
        { name: 'Child A', children: [{ name: 'Leaf' }] },
        { name: 'Child B' }
      ]
    }],
    orient: 'TB',  // 'TB', 'BT', 'LR', 'RL'
    layout: 'orthogonal'  // or 'radial'
  }]
};
```

## Parallel
```javascript
option = {
  parallelAxis: [
    { dim: 0, name: 'Price' },
    { dim: 1, name: 'Rating' },
    { dim: 2, name: 'Sales' }
  ],
  series: [{
    type: 'parallel',
    data: [[12.99, 4.5, 100], [9.99, 3.8, 200], [15.99, 4.9, 50]]
  }]
};
```

## Map
Requires registered map data (GeoJSON).
```javascript
// Register map first
echarts.registerMap('USA', geoJSON);

option = {
  series: [{
    type: 'map',
    map: 'USA',
    data: [
      { name: 'California', value: 1000 },
      { name: 'Texas', value: 800 }
    ]
  }]
};
```

## Custom Series
For user-defined rendering:
```javascript
series: [{
  type: 'custom',
  renderItem: function (params, api) {
    var categoryIndex = api.value(0);
    var start = api.coord([api.value(1), categoryIndex]);
    var end = api.coord([api.value(2), categoryIndex]);
    return {
      type: 'rect',
      shape: echarts.graphic.clipRectByRect(
        { x: start[0], y: start[1] - 10, width: end[0] - start[0], height: 20 },
        { x: params.coordSys.x, y: params.coordSys.y, width: params.coordSys.width, height: params.coordSys.height }
      ),
      style: api.style()
    };
  },
  data: [...]
}]
```

## Other Types
- **effectScatter** — scatter with ripple effect animation
- **pictorialBar** — bars with custom SVG/image symbols
- **themeRiver** — theme river (streamgraph) visualization
- **lines** — flight routes, migration paths on maps

## Source Code Locations
Each chart type's implementation is at: `src/chart/<type>/`
- e.g., `src/chart/bar/`, `src/chart/line/`, `src/chart/pie/`
