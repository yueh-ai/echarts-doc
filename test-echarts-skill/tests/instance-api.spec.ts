import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('instance-api.md', () => {

  test('setOption merge mode (default) preserves existing', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const seriesCount = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [
          { name: 'S1', type: 'bar', data: [10, 20, 30] },
          { name: 'S2', type: 'bar', data: [15, 25, 35] }
        ]
      });

      // Merge mode: add a third series, existing ones stay
      chart.setOption({
        series: [
          { name: 'S1', type: 'bar', data: [11, 21, 31] },
          { name: 'S2', type: 'bar', data: [16, 26, 36] },
          { name: 'S3', type: 'bar', data: [5, 10, 15] }
        ]
      });

      const opt = chart.getOption();
      return (opt.series as any[]).length;
    });

    expect(errors).toEqual([]);
    expect(seriesCount).toBe(3);
  });

  test('setOption notMerge replaces everything', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const seriesCount = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [
          { name: 'S1', type: 'bar', data: [10, 20, 30] },
          { name: 'S2', type: 'bar', data: [15, 25, 35] }
        ]
      });

      // notMerge: replace all
      chart.setOption({
        xAxis: { data: ['X', 'Y'] },
        yAxis: {},
        series: [{ name: 'Only', type: 'bar', data: [99, 88] }]
      }, { notMerge: true });

      const opt = chart.getOption();
      return (opt.series as any[]).length;
    });

    expect(errors).toEqual([]);
    expect(seriesCount).toBe(1);
  });

  test('getOption returns current state', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const title = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        title: { text: 'My Title' },
        xAxis: { data: ['A'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10] }]
      });

      const opt = chart.getOption();
      return (opt.title as any[])[0].text;
    });

    expect(errors).toEqual([]);
    expect(title).toBe('My Title');
  });

  test('resize changes chart dimensions', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const dims = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10] }]
      });

      chart.resize({ width: 400, height: 200 });
      return { w: chart.getWidth(), h: chart.getHeight() };
    });

    expect(errors).toEqual([]);
    expect(dims.w).toBe(400);
    expect(dims.h).toBe(200);
  });

  test('getDataURL returns base64 image', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const url = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20] }]
      });

      return chart.getDataURL({ type: 'png', pixelRatio: 1, backgroundColor: '#fff' });
    });

    expect(errors).toEqual([]);
    expect(url).toMatch(/^data:image\/png;base64,/);
  });

  test('convertToPixel and convertFromPixel round-trip', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const result = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { type: 'value', min: 0, max: 100 },
        yAxis: { type: 'value', min: 0, max: 100 },
        series: [{ type: 'scatter', data: [[50, 50]] }]
      });

      const pixel = chart.convertToPixel('grid', [50, 50]);
      const coord = chart.convertFromPixel('grid', pixel);
      // Round-trip should get back approximately the same coordinates
      return {
        pixelExists: Array.isArray(pixel) && pixel.length === 2,
        coordClose: Math.abs(coord[0] - 50) < 1 && Math.abs(coord[1] - 50) < 1
      };
    });

    expect(errors).toEqual([]);
    expect(result.pixelExists).toBe(true);
    expect(result.coordClose).toBe(true);
  });

  test('containPixel checks point within grid', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const result = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        grid: { left: 50, right: 50, top: 50, bottom: 50 },
        xAxis: { type: 'value' },
        yAxis: { type: 'value' },
        series: [{ type: 'scatter', data: [[50, 50]] }]
      });

      // Center of the chart should be within grid
      const inGrid = chart.containPixel('grid', [400, 300]);
      // Far outside should not be
      const outside = chart.containPixel('grid', [0, 0]);
      return { inGrid, outside };
    });

    expect(errors).toEqual([]);
    expect(result.inGrid).toBe(true);
    expect(result.outside).toBe(false);
  });

  test('showLoading and hideLoading', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.showLoading('default', {
        text: 'Loading...',
        color: '#c23531',
        maskColor: 'rgba(255, 255, 255, 0.8)'
      });
      chart.hideLoading();
      chart.setOption({
        xAxis: { data: ['A'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10] }]
      });
      return true;
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('clear removes content but instance remains', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const result = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10] }]
      });
      chart.clear();
      return { disposed: chart.isDisposed() };
    });

    expect(errors).toEqual([]);
    expect(result.disposed).toBeFalsy();
  });

  test('getInstanceByDom retrieves chart from DOM', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const dom = document.getElementById('chart')!;
      const chart = echarts.init(dom);
      chart.setOption({ xAxis: { data: ['A'] }, yAxis: {}, series: [{ type: 'bar', data: [1] }] });

      const retrieved = echarts.getInstanceByDom(dom);
      return retrieved === chart;
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });
});
