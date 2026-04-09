# Events & Actions

## Mouse Events

ECharts supports: `click`, `dblclick`, `mousedown`, `mousemove`, `mouseup`, `mouseover`, `mouseout`, `globalout`, `contextmenu`

### Basic Click Handler
```javascript
myChart.on('click', function (params) {
  console.log(params.name);       // data name
  console.log(params.value);      // data value
  console.log(params.seriesName); // series name
  console.log(params.dataIndex);  // index in data array
});
```

### Event Params Object
```typescript
{
  componentType: string,    // 'series', 'markLine', 'markPoint', 'timeLine'
  seriesType: string,       // 'line', 'bar', 'pie', etc.
  seriesIndex: number,
  seriesName: string,
  name: string,             // category name
  dataIndex: number,
  data: Object,             // raw data item
  dataType: string,         // 'node' or 'edge' (graph charts)
  value: number | Array,
  color: string
}
```

### Filtered Event Listening (Query)
```javascript
// Only listen to clicks on line series
chart.on('click', 'series.line', function (params) { ... });

// Only listen to a specific series
chart.on('mouseover', { seriesName: 'Sales' }, function (params) { ... });
```

### Blank Area Click
```javascript
myChart.getZr().on('click', function (event) {
  if (!event.target) {
    // Clicked on blank area (no graphic element)
    console.log('Clicked background');
  }
});
```

## Component Events

### Legend
```javascript
myChart.on('legendselectchanged', function (params) {
  var isSelected = params.selected[params.name];
  console.log(params.name + ' is ' + (isSelected ? 'selected' : 'unselected'));
});
```

### DataZoom
```javascript
myChart.on('datazoom', function (params) {
  console.log(params.start, params.end);  // percentage range
});
```

### Brush
```javascript
myChart.on('brushselected', function (params) {
  // params.batch contains selected data per series
});
```

### Other Events
- `selectchanged` — data selection changes
- `highlight` / `downplay` — emphasis state changes
- `datarangeselected` — visualMap range changes
- `restore` — chart reset
- `georoam` / `graphroam` / `treeroam` — pan/zoom on geo/graph/tree
- `timelinechanged` / `timelineplaychanged` — timeline changes
- `rendered` — frame rendering complete
- `finished` — all animation and progressive rendering done
- `axisbreakchanged` — axis break expand/collapse (v6.0.0+)

## Programmatic Actions (dispatchAction)

### Highlight / Downplay
```javascript
myChart.dispatchAction({
  type: 'highlight',
  seriesIndex: 0,
  dataIndex: 3
});

myChart.dispatchAction({
  type: 'downplay',
  seriesIndex: 0,
  dataIndex: 3
});
```

### Show / Hide Tooltip
```javascript
// Show tooltip at data point
myChart.dispatchAction({
  type: 'showTip',
  seriesIndex: 0,
  dataIndex: 5
});

// Show tooltip at position
myChart.dispatchAction({
  type: 'showTip',
  x: 100,
  y: 200
});

myChart.dispatchAction({ type: 'hideTip' });
```

### Legend Actions
```javascript
myChart.dispatchAction({ type: 'legendToggleSelect', name: 'Series A' });
myChart.dispatchAction({ type: 'legendAllSelect' });
myChart.dispatchAction({ type: 'legendInverseSelect' });
```

### Data Zoom
```javascript
myChart.dispatchAction({
  type: 'dataZoom',
  start: 20,
  end: 80
  // or: startValue / endValue
});
```

### Select / Unselect Data
```javascript
myChart.dispatchAction({ type: 'select', seriesIndex: 0, dataIndex: [1, 3] });
myChart.dispatchAction({ type: 'unselect', seriesIndex: 0, dataIndex: [1, 3] });
myChart.dispatchAction({ type: 'toggleSelect', seriesIndex: 0, dataIndex: 2 });
```

### Restore (Reset)
```javascript
myChart.dispatchAction({ type: 'restore' });
```

### Timeline
```javascript
myChart.dispatchAction({ type: 'timelineChange', currentIndex: 3 });
myChart.dispatchAction({ type: 'timelinePlayChange', playState: true });
```

## Drag Interaction Example

Using the graphic component for draggable data points:

```javascript
var data = [[15, 0], [-50, 10], [-56.5, 20]];

myChart.setOption({
  xAxis: { min: -100, max: 80, type: 'value' },
  yAxis: { min: -30, max: 60, type: 'value' },
  series: [{ id: 'a', type: 'line', smooth: true, symbolSize: 20, data: data }]
});

// Overlay draggable circles
myChart.setOption({
  graphic: data.map(function (item, dataIndex) {
    return {
      type: 'circle',
      position: myChart.convertToPixel('grid', item),
      shape: { r: 10 },
      invisible: true,
      draggable: true,
      z: 100,
      ondrag: function () {
        data[dataIndex] = myChart.convertFromPixel('grid', this.position);
        myChart.setOption({ series: [{ id: 'a', data: data }] });
      }
    };
  })
});
```

Key APIs: `convertToPixel(finder, coord)`, `convertFromPixel(finder, value)`
