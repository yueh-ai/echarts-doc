import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('rendering.md', () => {

  test('canvas renderer (default)', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const hasCanvas = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(hasCanvas).toBe(true);
  });

  test('SVG renderer', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const hasSvg = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart-svg')!, null, { renderer: 'svg' });
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });
      return !!document.querySelector('#chart-svg svg');
    });

    expect(errors).toEqual([]);
    expect(hasSvg).toBe(true);
  });

  test('large dataset with canvas renderer', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      // Generate 2000 data points
      const data: number[][] = [];
      for (let i = 0; i < 2000; i++) {
        data.push([Math.random() * 100, Math.random() * 100]);
      }
      chart.setOption({
        xAxis: { type: 'value' },
        yAxis: { type: 'value' },
        series: [{ type: 'scatter', data: data }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('sampling lttb on line chart', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      const data: number[] = [];
      for (let i = 0; i < 1000; i++) {
        data.push(Math.sin(i / 50) * 100 + Math.random() * 20);
      }
      chart.setOption({
        xAxis: { type: 'category', data: data.map((_, i) => String(i)) },
        yAxis: { type: 'value' },
        series: [{
          type: 'line',
          data: data,
          sampling: 'lttb'
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });
});
