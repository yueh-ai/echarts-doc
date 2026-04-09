# Rich Text Labels

Source: https://echarts.apache.org/handbook/en/how-to/label/rich-text/

Since v3.7, ECharts labels support rich text formatting with per-fragment styling, images, and layout control.

## Concepts

- **Text Block** — the entire label container (has position, rotation, background, border)
- **Text Fragment** — individual styled segments within a block, defined via `{styleName|text}` syntax

## Basic Example

```javascript
label: {
  formatter: [
    '{title|Category A}',
    '{value|1234}',
    '{unit|units}'
  ].join('\n'),

  // Block-level styles (defaults for all fragments)
  color: '#333',
  fontSize: 12,
  lineHeight: 20,
  backgroundColor: '#f5f5f5',
  padding: [5, 10],
  borderRadius: 4,

  // Fragment-level styles via rich
  rich: {
    title: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#c23531'
    },
    value: {
      fontSize: 24,
      color: '#333',
      padding: [5, 0]
    },
    unit: {
      fontSize: 10,
      color: '#999'
    }
  }
}
```

## Fragment Syntax

Use `{styleName|text content}` in the formatter string:
```javascript
formatter: '{a|styled text}{b|more text}\ndefault text{icon|}'
```

- Text not wrapped in `{...}` uses block-level styles
- `'\n'` creates line breaks (the only way to break lines)
- Fragments behave like CSS `inline-block` elements

## Available Style Properties

### Font & Fill
`fontStyle`, `fontWeight`, `fontSize`, `fontFamily`, `color`, `textBorderColor`, `textBorderWidth`

### Spacing & Sizing
`lineHeight`, `width`, `height`, `padding`, `align`, `verticalAlign`

### Visual Effects
`backgroundColor`, `borderColor`, `borderWidth`, `borderRadius`, `shadowColor`, `shadowBlur`, `shadowOffsetX`, `shadowOffsetY`

### Text Shadows
`textShadowColor`, `textShadowBlur`, `textShadowOffsetX`, `textShadowOffsetY`

**Note:** `width` and `height` only work when `rich` is specified.

## Image Icons in Labels

Use `backgroundColor` with an image object:
```javascript
rich: {
  weatherIcon: {
    backgroundColor: {
      image: 'path/to/sunny.png'
    },
    height: 30
  }
}
```

Usage in formatter: `'{weatherIcon|} Sunny'`

## Layout Techniques

### Horizontal Rules
```javascript
rich: {
  hr: {
    borderColor: '#777',
    width: '100%',
    borderWidth: 0.5,
    height: 0
  }
}
```

### Title Blocks
```javascript
rich: {
  header: {
    backgroundColor: '#333',
    color: '#fff',
    borderRadius: [4, 4, 0, 0],
    padding: [5, 10],
    width: '100%'
  }
}
```

### Simple Tables
Align fragments across multiple lines using consistent `width` values:
```javascript
formatter: '{name|Product A}{price|$12.99}\n{name|Product B}{price|$9.50}',
rich: {
  name: { width: 100, align: 'left' },
  price: { width: 60, align: 'right' }
}
```

## Label Positioning

```javascript
label: {
  position: 'top',    // 'bottom', 'left', 'right', 'inside', 'insideTopLeft', etc.
  distance: 10,       // offset from element
  rotate: 30,         // rotation angle in degrees
  align: 'center',    // horizontal alignment
  verticalAlign: 'middle'
}
```

Alignment applies before rotation.

## Layout Rules

- Line height determined by tallest fragment's `lineHeight`
- `align: 'left'` fragments placed left-to-right, `'right'` placed right-to-left
- `verticalAlign`: `'bottom'`, `'top'`, or `'middle'` within the line
