# FAQ & Troubleshooting

## General

### What to do if you have a technical problem?
1. Read the navigation on the left side of the option manual to understand configuration items
2. Browse this FAQ page
3. Create a simple reproducible example using the Official Editor, CodePen, CodeSandbox, or JSFiddle
4. Ask on stackoverflow with the example link

### Chart not displaying?
1. Verify `echarts.js` loads without errors (check browser console)
2. Ensure the `echarts` variable exists
3. **Container must have defined width and height** before `echarts.init()`

### ECharts free to use?
Yes, open-sourced under Apache License 2.0.

## Vue Integration

### Chart not working in Vue?
**Critical:** Do NOT use `reactive()` / `ref()` (Vue 3) or declare instances in `data()` (Vue 2). Vue's reactivity proxy breaks ECharts internal model access.

**Correct approach:**
```javascript
// Vue 3
import { shallowRef, onMounted, onUnmounted } from 'vue';
const chart = shallowRef(null);
onMounted(() => {
  chart.value = echarts.init(chartRef.value);
  chart.value.setOption({...});
});
onUnmounted(() => {
  chart.value?.dispose();
});
```

Or use `markRaw()`:
```javascript
data() {
  return { chart: markRaw(null) };
}
```

## Axis Issues

### Axis labels overlapping?
- Use `axisLabel.interval` to control display frequency
- Use `axisLabel.rotate` to angle labels (e.g., `rotate: 45`)

### How to show axis on the right side?
Set `onZero: false` in the axis configuration.

### Force first/last label to show?
```javascript
axisLabel: {
  showMinLabel: true,
  showMaxLabel: true
}
```

## Legend Issues

### Legend overlaps the chart area?
Adjust `grid.top` to add space:
```javascript
grid: { top: 80 }  // push chart area down
```

## Line Chart

### Ticks don't match my data?
Remove the `stack` property if you don't want stacked lines.

## Map Chart

### Province names overlap?
Modify `cp` coordinates in the map file, or adjust via `echarts.getMap('china')`.

### Maps of other countries?
Available at the `echarts-countries-js` repository on GitHub.

### How to make a custom map?
Use the mapshaper-plus tool to upload custom GeoJSON and generate ECharts-compatible map files.

### Map zoom events?
```javascript
// Enable roam first
series: [{ type: 'map', roam: true }]
// Then listen
myChart.on('georoam', function (params) {
  console.log(params);
});
```

## Gauge Chart

### How to set dashboard colors?
```javascript
series: [{
  type: 'gauge',
  axisLine: {
    lineStyle: {
      color: [[0.2, '#91c7ae'], [0.8, '#63869e'], [1, '#c23531']]
    }
  }
}]
```

## Baidu Map

### How to use ECharts with Baidu Map?
Include `echarts.js`, `bmap.js`, and the Baidu Map API with your access key. Set `bmap` in chart options. Retrieve the Baidu Map instance via:
```javascript
chart.getModel().getComponent('bmap').getBMap();
```

## Events

### How to handle chart clicks?
```javascript
myChart.on('click', function (params) {
  console.log(params.name, params.value);
});
```

See `events-and-actions.md` for comprehensive event handling.

## Common Mistakes

1. **Forgetting to register renderer** when using tree-shaking imports
2. **Container has no dimensions** — always set width/height before init
3. **Using Vue reactive** on chart instance — use shallowRef instead
4. **Not disposing** chart instances in SPAs — causes memory leaks
5. **Missing components** in tree-shaking — if a feature doesn't work, check you imported and registered the component
6. **setOption merge confusion** — by default it merges, use `notMerge: true` to replace entirely

## Resources
- Official Examples: https://echarts.apache.org/examples/en/index.html
- Theme Builder: https://echarts.apache.org/en/theme-builder.html
- Cheat Sheet: https://echarts.apache.org/en/cheat-sheet.html
- awesome-echarts repo for community resources
