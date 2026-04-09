# Security Best Practices

Source: https://echarts.apache.org/handbook/en/best-practices/security/

## Core Principle

ECharts assumes inputs originate from trusted sources and does **not** perform automatic sanitization. Developers must handle security preprocessing when using untrusted data.

## High-Risk APIs

### HTML-Rendering Options
These accept raw HTML strings — vulnerable to XSS if fed untrusted input:
- `tooltip.formatter` — most common risk vector
- `toolbox.feature.dataView.optionToContent`
- `toolbox.feature.dataView.title`
- `toolbox.feature.dataView.lang`
- `tooltip.extraCssText` — injects inline CSS

### URL-Based Options
- `title.link`, `title.sublink`
- `series-treemap.data.link`
- `series-sunburst.data.link`

### Download Features
- `toolbox.feature.saveAsImage.name` and `.type` — form filenames without sanitization

### JavaScript Callbacks
Any function-type option poses risk if sourced from untrusted origins.

## Mitigation Strategies

### 1. HTML Escaping (Primary Defense)
Convert special characters before passing to ECharts:
- `&` → `&amp;`
- `<` → `&lt;`
- `>` → `&gt;`
- `"` → `&quot;`
- `'` → `&#39;`

ECharts provides a built-in utility:
```javascript
echarts.format.encodeHTML(untrustedString);
```

### 2. HTML Sanitization
Use a well-maintained sanitizer library to whitelist safe tags and remove:
- Script tags and event handlers
- Dangerous protocols (`javascript:`, `data:`)
- Style injections

### 3. Sandboxing
For executing untrusted code, use sandboxed iframes for isolation.

### 4. URL Validation
Whitelist acceptable protocols (`http:`, `https:`) before passing URLs to ECharts to block `javascript:` and `data:` scheme attacks.

### 5. Filename Sanitization
Restrict download filenames to ASCII alphanumeric characters and validate length limits.

## Safe Tooltip Example
```javascript
tooltip: {
  formatter: function (params) {
    // SAFE: escape untrusted data before rendering as HTML
    return echarts.format.encodeHTML(params.name) + ': ' +
           echarts.format.encodeHTML(params.value);
  }
}
```
