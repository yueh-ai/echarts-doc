# Data Transitions & Animation

Source: https://echarts.apache.org/handbook/en/how-to/animation/transition/

ECharts automatically applies smooth transitions when data is added, updated, or removed. Call `setOption()` with new data and ECharts handles the rest.

## Two Animation Scenarios

### Enter Animation (initial/new data)
```javascript
option = {
  animationDuration: 1000,         // ms (default: 1000)
  animationEasing: 'cubicOut',     // easing function
  animationDelay: 0,               // delay before start (ms)
  // Can be set per series or globally
};
```

### Update Animation (existing data changes)
```javascript
option = {
  animationDurationUpdate: 300,    // ms for updates
  animationEasingUpdate: 'cubicInOut',
  animationDelayUpdate: 0,
};
```

These can be set globally in the option or per series.

## Data Diffing by `name`

ECharts diffs data by the `name` property to determine enter/update/exit:
- Previous: `['A', 'B', 'C']` → New: `['B', 'C', 'D']`
- `B`, `C` → **update** animation
- `A` → **exit** (removed) animation
- `D` → **enter** (added) animation

## Staggered Animations

Use callback functions for delay to create cascading effects:
```javascript
option = {
  animationDelay: function (idx) {
    return idx * 100;  // each item starts 100ms after the previous
  },
  animationDelayUpdate: function (idx) {
    return idx * 50;
  }
};
```

## Disabling Animation

```javascript
// Globally
option = { animation: false };

// Auto-disable when too many elements
option = { animationThreshold: 2000 };  // default: 2000
```

## Easing Functions

Built-in easing options include: `'linear'`, `'cubicIn'`, `'cubicOut'`, `'cubicInOut'`, `'quadraticIn'`, `'quadraticOut'`, `'quarticIn'`, `'quarticOut'`, `'quinticIn'`, `'quinticOut'`, `'sinusoidalIn'`, `'sinusoidalOut'`, `'exponentialIn'`, `'exponentialOut'`, `'circularIn'`, `'circularOut'`, `'elasticIn'`, `'elasticOut'`, `'backIn'`, `'backOut'`, `'bounceIn'`, `'bounceOut'`

## Detecting Animation Completion

```javascript
myChart.on('rendered', function () {
  // All animations finished — safe to call getDataURL()
  var url = myChart.getDataURL();
});
```

The `'rendered'` event fires when a frame finishes rendering.
The `'finished'` event fires when all animation and progressive rendering is done.

## Universal Transition (v5.2.0+)

Enable morphing animations between different chart types:

```javascript
import { UniversalTransition } from 'echarts/features';
echarts.use([UniversalTransition]);

series: [{
  type: 'bar',
  universalTransition: true,
  data: [...]
}]

// Later, switch to pie:
chart.setOption({
  series: [{
    type: 'pie',
    universalTransition: true,
    data: [...]
  }]
});
// ECharts morphs bars into pie slices
```

## Performance Tips

- Set `animation: false` for large datasets (>10K points)
- Use `animationThreshold` to auto-disable
- `lazyUpdate: true` in `setOption()` batches animation frames
