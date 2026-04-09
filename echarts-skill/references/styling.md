# Styling & Themes

## Four Styling Approaches

### 1. Themes

**Built-in dark theme:**
```javascript
var chart = echarts.init(dom, 'dark');
```

**Custom theme (JSON):**
```javascript
fetch('theme/vintage.json')
  .then(r => r.json())
  .then(theme => {
    echarts.registerTheme('vintage', theme);
    var chart = echarts.init(dom, 'vintage');
  });
```

Create themes at: https://echarts.apache.org/en/theme-builder.html

**v6: setTheme (dynamic):**
```javascript
chart.setTheme('dark');
// or chart.setTheme(themeObject);
```
Note: `setTheme()` discards previous merge-mode `setOption()` calls.

### 2. Color Palette

**Global palette:**
```javascript
option = {
  color: ['#c23531', '#2f4554', '#61a0a8', '#d48265', '#91c7ae', '#749f83', '#ca8622']
};
```

**Series-specific palette:**
```javascript
series: [{
  type: 'pie',
  color: ['#37A2DA', '#32C5E9', '#67E0E3', '#9FE6B8', '#FFDB5C']
}]
```

### 3. Direct Style Configuration

Style properties available on most visual elements:

**itemStyle** (shapes: bars, scatter points, pie slices):
```javascript
itemStyle: {
  color: '#c23531',
  borderColor: '#000',
  borderWidth: 1,
  borderRadius: [5, 5, 0, 0],  // bar border radius
  shadowBlur: 10,
  shadowColor: 'rgba(0, 0, 0, 0.5)',
  shadowOffsetX: 5,
  shadowOffsetY: 5,
  opacity: 0.8
}
```

**lineStyle** (lines):
```javascript
lineStyle: {
  color: 'green',
  width: 4,
  type: 'dashed'  // 'solid', 'dashed', 'dotted'
}
```

**areaStyle** (area fill):
```javascript
areaStyle: {
  color: 'rgba(0, 128, 255, 0.3)'
}
```

**label** (text labels):
```javascript
label: {
  show: true,
  position: 'top',   // 'bottom', 'inside', 'left', 'right', etc.
  formatter: '{b}: {c}',
  fontSize: 14,
  color: '#333'
}
```

### 4. Emphasis (Hover) State

```javascript
series: [{
  type: 'scatter',
  itemStyle: { color: 'red' },
  label: { show: true, formatter: 'Normal' },
  emphasis: {
    itemStyle: { color: 'blue' },
    label: { show: true, formatter: 'Hovered!' }
  },
  // Other states:
  select: {
    itemStyle: { color: 'green' }
  },
  blur: {
    itemStyle: { opacity: 0.3 }
  }
}]
```

## Gradient Colors

**Linear gradient:**
```javascript
itemStyle: {
  color: {
    type: 'linear',
    x: 0, y: 0, x2: 0, y2: 1,
    colorStops: [
      { offset: 0, color: 'rgb(251, 118, 123)' },
      { offset: 1, color: 'rgb(204, 46, 72)' }
    ]
  }
}
```

**Radial gradient:**
```javascript
itemStyle: {
  color: {
    type: 'radial',
    x: 0.5, y: 0.5, r: 0.5,
    colorStops: [
      { offset: 0, color: '#f7f8fa' },
      { offset: 1, color: '#cdd0d5' }
    ]
  }
}
```

## Background

```javascript
option = {
  backgroundColor: '#1a1a2e',
  // or gradient:
  backgroundColor: {
    type: 'radial',
    x: 0.3, y: 0.3, r: 0.8,
    colorStops: [
      { offset: 0, color: '#f7f8fa' },
      { offset: 1, color: '#cdd0d5' }
    ]
  }
};
```
