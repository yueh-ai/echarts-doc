import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

async function renderChart(page: Page, option: any) {
  return page.evaluate((opt) => {
    const chart = echarts.init(document.getElementById('chart')!);
    chart.setOption(opt);
    const canvas = document.querySelector('#chart canvas') as HTMLCanvasElement;
    return canvas && canvas.width > 0;
  }, option);
}

test.describe('chart-types.md', () => {

  test('bar chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      xAxis: { data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      yAxis: {},
      series: [{ type: 'bar', data: [23, 24, 18, 25, 27, 28, 25] }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('stacked bar chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      xAxis: { data: ['A', 'B', 'C'] },
      yAxis: {},
      series: [
        { type: 'bar', stack: 'total', data: [10, 20, 30] },
        { type: 'bar', stack: 'total', data: [15, 25, 35] }
      ]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('line chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      xAxis: { type: 'category', data: ['A', 'B', 'C'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', data: [120, 200, 150] }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('smooth area line chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      xAxis: { type: 'category', data: ['A', 'B', 'C', 'D'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', smooth: true, areaStyle: {}, data: [120, 200, 150, 80] }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('pie chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      series: [{
        type: 'pie',
        data: [
          { value: 335, name: 'Direct' },
          { value: 234, name: 'Union Ad' },
          { value: 1548, name: 'Search Engine' }
        ]
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('donut chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      series: [{
        type: 'pie',
        radius: ['40%', '70%'],
        data: [
          { value: 335, name: 'Direct' },
          { value: 234, name: 'Email' },
          { value: 1548, name: 'Search' }
        ]
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('scatter chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      xAxis: {},
      yAxis: {},
      series: [{
        type: 'scatter',
        data: [[10, 5], [0, 8], [6, 10], [2, 12], [8, 9]]
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('radar chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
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
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('heatmap', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed'] },
      yAxis: { type: 'category', data: ['Morning', 'Afternoon', 'Evening'] },
      visualMap: { min: 0, max: 10 },
      series: [{
        type: 'heatmap',
        data: [[0, 0, 5], [0, 1, 1], [1, 0, 3], [1, 1, 8], [2, 0, 7], [2, 1, 2]]
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('treemap', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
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
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('sunburst', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      series: [{
        type: 'sunburst',
        data: [
          { name: 'A', children: [{ name: 'A1', value: 10 }, { name: 'A2', value: 20 }] },
          { name: 'B', value: 30 }
        ],
        radius: [0, '90%']
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('graph (network)', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      series: [{
        type: 'graph',
        layout: 'force',
        data: [
          { name: 'Node 1', symbolSize: 50 },
          { name: 'Node 2', symbolSize: 30 }
        ],
        links: [{ source: 'Node 1', target: 'Node 2' }],
        force: { repulsion: 1000 }
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('sankey', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      series: [{
        type: 'sankey',
        data: [{ name: 'a' }, { name: 'b' }, { name: 'c' }],
        links: [
          { source: 'a', target: 'b', value: 5 },
          { source: 'a', target: 'c', value: 3 }
        ]
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('gauge', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      series: [{
        type: 'gauge',
        data: [{ value: 50, name: 'Score' }],
        detail: { formatter: '{value}%' },
        axisLine: { lineStyle: { width: 10 } }
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('funnel', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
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
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('candlestick', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      xAxis: { data: ['2017-10-24', '2017-10-25', '2017-10-26'] },
      yAxis: {},
      series: [{
        type: 'candlestick',
        data: [
          [20, 34, 10, 38],
          [40, 35, 30, 50],
          [31, 38, 33, 44]
        ]
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('boxplot', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      xAxis: { type: 'category', data: ['Group A', 'Group B'] },
      yAxis: { type: 'value' },
      series: [{
        type: 'boxplot',
        data: [
          [655, 850, 940, 980, 1175],
          [672, 780, 840, 900, 1070]
        ]
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('tree', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      series: [{
        type: 'tree',
        data: [{
          name: 'Root',
          children: [
            { name: 'Child A', children: [{ name: 'Leaf' }] },
            { name: 'Child B' }
          ]
        }],
        orient: 'TB',
        layout: 'orthogonal'
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('parallel', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);
    const ok = await renderChart(page, {
      parallelAxis: [
        { dim: 0, name: 'Price' },
        { dim: 1, name: 'Rating' },
        { dim: 2, name: 'Sales' }
      ],
      series: [{
        type: 'parallel',
        data: [[12.99, 4.5, 100], [9.99, 3.8, 200], [15.99, 4.9, 50]]
      }]
    });
    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });
});
