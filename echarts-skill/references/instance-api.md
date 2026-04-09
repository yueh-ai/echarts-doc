# ECharts Instance API

Created via `echarts.init()`. All methods called on the instance object.

## echarts Global Methods

### init
```javascript
var chart = echarts.init(dom, theme?, opts?);
// dom: HTMLDivElement or HTMLCanvasElement
// theme: string (registered name) or object
// opts: { renderer, devicePixelRatio, width, height, locale }
```

### Other Global Methods
- `echarts.dispose(chart)` — destroy instance
- `echarts.getInstanceByDom(dom)` — get instance from DOM element
- `echarts.registerTheme(name, theme)` — register a theme
- `echarts.registerMap(name, geoJSON, specialAreas?)` — register map data
- `echarts.connect(group)` — link chart instances for synchronized interaction
- `echarts.disconnect(group)` — unlink chart group
- `echarts.use(components)` — register components (tree-shaking)
- `echarts.setPlatformAPI(api)` — customize platform APIs (SSR, Node.js)

## Instance Methods

### setOption(option, opts?)
The primary method to configure and update charts.

```javascript
// Simple
chart.setOption(option);

// With merge options
chart.setOption(option, { notMerge: false, lazyUpdate: false, silent: false });

// Replace specific component types
chart.setOption(option, { replaceMerge: ['xAxis', 'series'] });
```

**Merge modes:**
- **Normal merge** (default): preserves existing components, maps by id/name
- **notMerge: true**: replaces everything
- **replaceMerge**: removes unmatched components only in specified types

### getOption()
Returns the current merged option including user interaction state.

### resize(opts?)
```javascript
chart.resize();
chart.resize({ width: 800, height: 400 });
chart.resize({ animation: { duration: 300 } });
```

### getWidth() / getHeight()
Returns container pixel dimensions.

### getDom()
Returns the container DOM element.

### dispose()
Permanently releases the instance. Call when removing from DOM.

### isDisposed()
Returns `boolean` disposal status.

### clear()
Removes all components and series (but doesn't dispose).

## Export Methods

### getDataURL(opts?)
```javascript
var url = chart.getDataURL({
  type: 'png',           // 'png', 'jpg', 'svg'
  pixelRatio: 2,
  backgroundColor: '#fff',
  excludeComponents: ['toolbox']
});
```

### getConnectedDataURL(opts?)
Exports connected charts as one image, preserving container positioning.

### renderToSVGString(opts?) (v5.3.0+)
```javascript
var svgStr = chart.renderToSVGString({ useViewBox: true });
```

## Coordinate Conversion

### convertToPixel(finder, coord)
Logical coordinates → pixel position.
```javascript
var pixel = chart.convertToPixel('grid', [10, 20]);
// finder can be: 'grid', 'polar', 'geo', { seriesIndex: 0 }, { gridIndex: 0 }
```

### convertFromPixel(finder, pixel)
Pixel position → logical coordinates.
```javascript
var coord = chart.convertFromPixel('grid', [100, 200]);
```

### containPixel(finder, pixel)
Test if pixel point is within a coordinate system.
```javascript
var isIn = chart.containPixel('grid', [100, 200]); // boolean
```

## Event Methods

### on(eventName, query?, handler, context?)
```javascript
chart.on('click', function (params) { ... });
chart.on('click', 'series.line', function (params) { ... });
chart.on('click', { seriesName: 'Sales' }, function (params) { ... });
```

### off(eventName?, handler?)
```javascript
chart.off('click');           // remove all click handlers
chart.off('click', myHandler); // remove specific handler
```

### dispatchAction(payload)
```javascript
chart.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: 3 });
```

## Data Methods

### appendData(opts)
Incremental data loading for large datasets:
```javascript
chart.appendData({ seriesIndex: 0, data: newDataChunk });
```
Works with scatter, lines, and GL variants.

## Theme (v6.0.0+)

### setTheme(theme, opts?)
```javascript
chart.setTheme('dark');
chart.setTheme(themeObject);
```
Warning: discards previous merge-mode setOption calls.

## Loading Animation

### showLoading(type?, opts?)
```javascript
chart.showLoading('default', {
  text: 'Loading...',
  color: '#c23531',
  textColor: '#000',
  maskColor: 'rgba(255, 255, 255, 0.8)',
  fontSize: 14
});
```

### hideLoading()
```javascript
chart.hideLoading();
```

## Group (Multi-chart Sync)

```javascript
chart1.group = 'group1';
chart2.group = 'group1';
echarts.connect('group1');
// Now tooltips, legends, and dataZoom sync across chart1 and chart2
```
