import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('components.md', () => {

  test('tooltip with axis trigger', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'cross' },
          formatter: '{b}: {c}'
        },
        xAxis: { data: ['Mon', 'Tue', 'Wed'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('tooltip with item trigger and function formatter', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        tooltip: {
          trigger: 'item',
          formatter: function (params: any) {
            return params.seriesName + ': ' + params.value;
          }
        },
        series: [{
          name: 'Sales',
          type: 'pie',
          data: [{ value: 335, name: 'A' }, { value: 234, name: 'B' }]
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('scroll legend', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        legend: {
          type: 'scroll',
          orient: 'vertical',
          right: 10,
          top: 20,
          bottom: 20,
          data: ['S1', 'S2', 'S3', 'S4', 'S5']
        },
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [
          { name: 'S1', type: 'bar', data: [1, 2, 3] },
          { name: 'S2', type: 'bar', data: [2, 3, 4] },
          { name: 'S3', type: 'bar', data: [3, 4, 5] },
          { name: 'S4', type: 'bar', data: [4, 5, 6] },
          { name: 'S5', type: 'bar', data: [5, 6, 7] }
        ]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('multiple Y-axes', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['Mon', 'Tue', 'Wed'] },
        yAxis: [
          { type: 'value', name: 'Quantity', position: 'left' },
          { type: 'value', name: 'Price', position: 'right' }
        ],
        series: [
          { type: 'bar', yAxisIndex: 0, data: [100, 200, 300] },
          { type: 'line', yAxisIndex: 1, data: [10, 20, 15] }
        ]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('dataZoom slider', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: Array.from({ length: 50 }, (_, i) => 'Item ' + i) },
        yAxis: {},
        dataZoom: [
          { type: 'slider', xAxisIndex: 0, start: 0, end: 50 },
          { type: 'inside', xAxisIndex: 0 }
        ],
        series: [{ type: 'bar', data: Array.from({ length: 50 }, () => Math.random() * 100) }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('visualMap continuous', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed'] },
        yAxis: { type: 'category', data: ['AM', 'PM'] },
        visualMap: {
          type: 'continuous',
          min: 0,
          max: 100,
          inRange: { color: ['#50a3ba', '#eac736', '#d94e5d'] },
          calculable: true
        },
        series: [{
          type: 'heatmap',
          data: [[0, 0, 50], [0, 1, 10], [1, 0, 30], [1, 1, 80], [2, 0, 70], [2, 1, 20]]
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('toolbox with features', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        toolbox: {
          feature: {
            saveAsImage: {},
            dataZoom: {},
            restore: {},
            magicType: { type: ['line', 'bar'] }
          }
        },
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('markPoint and markLine', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
        yAxis: {},
        series: [{
          type: 'line',
          data: [120, 200, 150, 80, 70],
          markPoint: {
            data: [
              { type: 'max', name: 'Max' },
              { type: 'min', name: 'Min' }
            ]
          },
          markLine: {
            data: [
              { type: 'average', name: 'Average' }
            ]
          }
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('graphic custom text element', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        graphic: {
          elements: [{
            type: 'text',
            left: 'center',
            top: 'center',
            style: {
              text: 'Watermark',
              fontSize: 80,
              fill: 'rgba(0,0,0,0.1)'
            }
          }]
        },
        xAxis: { data: ['A', 'B'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20] }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('aria with decal', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        aria: { enabled: true, decal: { show: true } },
        series: [{
          type: 'pie',
          data: [
            { value: 335, name: 'A' },
            { value: 234, name: 'B' },
            { value: 100, name: 'C' }
          ]
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });
});
