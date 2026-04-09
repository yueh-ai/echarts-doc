# Dataset & Data Transforms

## Dataset Component

The `dataset` component manages data separately from series, enabling data reuse and cleaner configuration.

### 2D Array Format
```javascript
option = {
  dataset: {
    source: [
      ['product', '2015', '2016', '2017'],
      ['Matcha Latte', 43.3, 85.8, 93.7],
      ['Milk Tea', 83.1, 73.4, 55.1],
      ['Cheese Cocoa', 86.4, 65.2, 82.5],
      ['Walnut Brownie', 72.4, 53.9, 39.1]
    ]
  },
  xAxis: { type: 'category' },
  yAxis: {},
  series: [{ type: 'bar' }, { type: 'bar' }, { type: 'bar' }]
};
```

### Object Array Format
```javascript
dataset: {
  dimensions: ['product', '2015', '2016', '2017'],
  source: [
    { product: 'Matcha Latte', '2015': 43.3, '2016': 85.8, '2017': 93.7 },
    { product: 'Milk Tea', '2015': 83.1, '2016': 73.4, '2017': 55.1 }
  ]
}
```

### Series Layout By
- `'column'` (default): each column becomes a series
- `'row'`: each row becomes a series

### Dimension Types
- `'number'` — numeric (default)
- `'ordinal'` — categorical/text
- `'time'` — temporal
- `'float'` / `'int'` — TypedArray optimization

```javascript
dataset: {
  dimensions: [
    { name: 'score' },
    'amount',
    { name: 'product', type: 'ordinal' }
  ],
  source: [...]
}
```

### Encode (Data-to-Visual Mapping)
```javascript
series: [{
  type: 'bar',
  encode: {
    x: 'amount',
    y: 'product',
    tooltip: ['product', 'score'],
    seriesName: [1, 3],
    itemId: 2,
    itemName: 3
  }
}]
```

### Default Mapping Rules
- **With category axis:** First column → axis; subsequent columns → series
- **Without category axis:** Every two columns → one series (x, y)
- **Without axes (pie):** First column → name, second → value

### Multiple Datasets
```javascript
dataset: [
  { source: [...] },   // datasetIndex: 0
  { source: [...] }    // datasetIndex: 1
],
series: [
  { datasetIndex: 1 },  // uses 2nd dataset
  { datasetIndex: 0 }   // uses 1st dataset
]
```

## Data Transforms

Transforms generate new datasets from source data: `outData = f(inputData)`.

### Filter Transform
```javascript
dataset: [
  {
    source: [
      ['Product', 'Sales', 'Price', 'Year'],
      ['Cake', 123, 32, 2011],
      ['Cereal', 231, 14, 2011],
      ['Cake', 135, 28, 2012],
      ['Cereal', 241, 19, 2012]
    ]
  },
  {
    transform: {
      type: 'filter',
      config: { dimension: 'Year', value: 2011 }
    }
  }
],
series: [{ type: 'pie', datasetIndex: 1 }]
```

**Relational operators:** `>`, `>=`, `<`, `<=`, `=`, `!=`, `reg` (regex)

**Multiple conditions:**
```javascript
config: { dimension: 'Price', '>=': 20, '<': 30 }  // AND

// Complex logic
config: {
  and: [
    { dimension: 'Year', '=': 2011 },
    { or: [
      { dimension: 'Price', '<': 20 },
      { dimension: 'Price', '>': 50 }
    ]}
  ]
}
```

**Parsers:** `parser: 'time'`, `parser: 'trim'`, `parser: 'number'`

### Sort Transform
```javascript
{
  transform: {
    type: 'sort',
    config: { dimension: 'score', order: 'asc' }  // or 'desc'
  }
}

// Multi-dimension sort
{
  transform: {
    type: 'sort',
    config: [
      { dimension: 'profession', order: 'desc' },
      { dimension: 'score', order: 'desc' }
    ]
  }
}
```

### Piped Transforms (Chained)
```javascript
{
  transform: [
    { type: 'filter', config: { dimension: 'Product', value: 'Tofu' } },
    { type: 'sort', config: { dimension: 'Year', order: 'desc' } }
  ]
}
```

### Multiple Output Data
Some transforms (like boxplot) produce multiple results:
```javascript
{
  fromDatasetIndex: 1,
  fromTransformResult: 1  // access result[1]
}
```

### Debug Mode
```javascript
transform: { type: 'filter', config: {...}, print: true }
```

### External Transforms (e.g., ecStat)
```javascript
import { transform } from 'echarts-stat';
echarts.registerTransform(transform.regression);

// Use:
transform: {
  type: 'ecStat:regression',
  config: { method: 'exponential' }
}
```

### Tree-Shaking Note
When using tree-shakeable imports, register DatasetComponent and TransformComponent:
```javascript
import { DatasetComponent, TransformComponent } from 'echarts/components';
echarts.use([DatasetComponent, TransformComponent]);
```

## Supported Chart Types for Dataset
`line`, `bar`, `pie`, `scatter`, `effectScatter`, `parallel`, `candlestick`, `map`, `funnel`, `custom`

Special types (treemap, graph, lines) and very large datasets (>1M items) still require `series.data`.
