import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('dataset-and-transforms.md', () => {

  test('dataset with 2D array source', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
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
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('dataset with object array and dimensions', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        dataset: {
          dimensions: ['product', '2015', '2016'],
          source: [
            { product: 'Matcha Latte', '2015': 43.3, '2016': 85.8 },
            { product: 'Milk Tea', '2015': 83.1, '2016': 73.4 }
          ]
        },
        xAxis: { type: 'category' },
        yAxis: {},
        series: [{ type: 'bar' }, { type: 'bar' }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('encode mapping', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        dataset: {
          source: [
            ['product', 'amount', 'score'],
            ['Cake', 123, 80],
            ['Cereal', 231, 60],
            ['Tofu', 135, 90]
          ]
        },
        xAxis: {},
        yAxis: { type: 'category' },
        series: [{
          type: 'bar',
          encode: { x: 'amount', y: 'product' }
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('filter transform', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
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
        xAxis: { type: 'category' },
        yAxis: {},
        series: [{ type: 'bar', datasetIndex: 1 }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('sort transform', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        dataset: [
          {
            source: [
              ['Product', 'Sales'],
              ['Cake', 123],
              ['Cereal', 231],
              ['Tofu', 50]
            ]
          },
          {
            transform: {
              type: 'sort',
              config: { dimension: 'Sales', order: 'desc' }
            }
          }
        ],
        xAxis: { type: 'category' },
        yAxis: {},
        series: [{ type: 'bar', datasetIndex: 1 }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('chained transforms (filter + sort)', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        dataset: [
          {
            source: [
              ['Product', 'Sales', 'Year'],
              ['Cake', 123, 2011],
              ['Cereal', 231, 2011],
              ['Tofu', 50, 2012],
              ['Pie', 300, 2011]
            ]
          },
          {
            transform: [
              { type: 'filter', config: { dimension: 'Year', value: 2011 } },
              { type: 'sort', config: { dimension: 'Sales', order: 'desc' } }
            ]
          }
        ],
        xAxis: { type: 'category' },
        yAxis: {},
        series: [{ type: 'bar', datasetIndex: 1 }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('multiple datasets with datasetIndex', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        dataset: [
          { source: [['cat', 'val'], ['A', 10], ['B', 20]] },
          { source: [['cat', 'val'], ['X', 30], ['Y', 40]] }
        ],
        xAxis: [
          { type: 'category', gridIndex: 0 },
          { type: 'category', gridIndex: 1 }
        ],
        yAxis: [
          { gridIndex: 0 },
          { gridIndex: 1 }
        ],
        grid: [
          { left: '10%', right: '55%', top: '10%', bottom: '10%' },
          { left: '55%', right: '10%', top: '10%', bottom: '10%' }
        ],
        series: [
          { type: 'bar', datasetIndex: 0, xAxisIndex: 0, yAxisIndex: 0 },
          { type: 'bar', datasetIndex: 1, xAxisIndex: 1, yAxisIndex: 1 }
        ]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });
});
