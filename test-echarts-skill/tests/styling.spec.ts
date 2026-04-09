import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('styling.md', () => {

  test('built-in dark theme', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!, 'dark');
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('custom theme via registerTheme', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      echarts.registerTheme('myTheme', {
        color: ['#dd6b66', '#759aa0', '#e69d87', '#8dc1a9'],
        backgroundColor: '#333'
      });
      const chart = echarts.init(document.getElementById('chart')!, 'myTheme');
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('series-specific color palette', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        series: [{
          type: 'pie',
          color: ['#37A2DA', '#32C5E9', '#67E0E3', '#9FE6B8', '#FFDB5C'],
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

  test('itemStyle with all properties', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{
          type: 'bar',
          data: [10, 20, 30],
          itemStyle: {
            color: '#c23531',
            borderColor: '#000',
            borderWidth: 1,
            borderRadius: [5, 5, 0, 0],
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
            shadowOffsetX: 5,
            shadowOffsetY: 5,
            opacity: 0.8
          }
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('lineStyle variations (dashed, dotted)', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { type: 'category', data: ['A', 'B', 'C', 'D'] },
        yAxis: { type: 'value' },
        series: [
          { type: 'line', data: [10, 20, 15, 25], lineStyle: { type: 'dashed', width: 3 } },
          { type: 'line', data: [5, 15, 10, 20], lineStyle: { type: 'dotted', color: 'green' } }
        ]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('emphasis state via dispatchAction highlight', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{
          type: 'bar',
          data: [10, 20, 30],
          itemStyle: { color: 'red' },
          emphasis: {
            itemStyle: { color: 'blue' },
            label: { show: true, formatter: 'Hovered!' }
          }
        }]
      });

      // Trigger emphasis programmatically
      chart.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: 1 });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('linear gradient itemStyle', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{
          type: 'bar',
          data: [10, 20, 30],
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
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('label with formatter', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{
          type: 'bar',
          data: [10, 20, 30],
          label: {
            show: true,
            position: 'top',
            formatter: '{b}: {c}',
            fontSize: 14,
            color: '#333'
          }
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('background gradient', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        backgroundColor: {
          type: 'radial',
          x: 0.3, y: 0.3, r: 0.8,
          colorStops: [
            { offset: 0, color: '#f7f8fa' },
            { offset: 1, color: '#cdd0d5' }
          ]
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
});
