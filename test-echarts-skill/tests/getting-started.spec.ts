import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('getting-started.md', () => {

  test('basic chart init with container dimensions', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const rendered = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        title: { text: 'ECharts Getting Started Example' },
        tooltip: {},
        legend: { data: ['sales'] },
        xAxis: { data: ['Shirts', 'Cardigans', 'Chiffons', 'Pants', 'Heels', 'Socks'] },
        yAxis: {},
        series: [{ name: 'sales', type: 'bar', data: [5, 20, 36, 10, 10, 20] }]
      });
      const canvas = document.querySelector('#chart canvas') as HTMLCanvasElement;
      return canvas && canvas.width > 0;
    });

    expect(errors).toEqual([]);
    expect(rendered).toBe(true);
  });

  test('explicit size override in init opts', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const dims = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart-no-size')!, null, {
        width: 600, height: 400
      });
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{ type: 'bar', data: [1, 2, 3] }]
      });
      return { w: chart.getWidth(), h: chart.getHeight() };
    });

    expect(errors).toEqual([]);
    expect(dims.w).toBe(600);
    expect(dims.h).toBe(400);
  });

  test('dispose releases instance', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const disposed = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({ xAxis: { data: ['A'] }, yAxis: {}, series: [{ type: 'bar', data: [1] }] });
      chart.dispose();
      return chart.isDisposed();
    });

    expect(errors).toEqual([]);
    expect(disposed).toBe(true);
  });

  test('resize updates chart dimensions', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const newWidth = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({ xAxis: { data: ['A'] }, yAxis: {}, series: [{ type: 'bar', data: [1] }] });
      chart.resize({ width: 500, height: 300 });
      return chart.getWidth();
    });

    expect(errors).toEqual([]);
    expect(newWidth).toBe(500);
  });
});
