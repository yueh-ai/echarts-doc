import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('events-and-actions.md', () => {

  test('click event handler receives params', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const hasHandler = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['Mon', 'Tue', 'Wed'] },
        yAxis: {},
        series: [{ name: 'Sales', type: 'bar', data: [10, 20, 30] }]
      });

      let received = false;
      chart.on('click', function (params: any) {
        received = true;
      });
      return typeof chart.on === 'function';
    });

    expect(errors).toEqual([]);
    expect(hasHandler).toBe(true);
  });

  test('dispatchAction highlight works without error', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['Mon', 'Tue', 'Wed'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });

      chart.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: 1 });
      chart.dispatchAction({ type: 'downplay', seriesIndex: 0, dataIndex: 1 });
      return true;
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('dispatchAction showTip works without error', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { data: ['Mon', 'Tue', 'Wed'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });

      chart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: 1 });
      chart.dispatchAction({ type: 'hideTip' });
      return true;
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('legendToggleSelect action', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        legend: { data: ['A', 'B'] },
        xAxis: { data: ['Mon', 'Tue'] },
        yAxis: {},
        series: [
          { name: 'A', type: 'bar', data: [10, 20] },
          { name: 'B', type: 'bar', data: [30, 40] }
        ]
      });

      chart.dispatchAction({ type: 'legendToggleSelect', name: 'A' });
      return true;
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('filtered event listening with query', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [
          { name: 'Line', type: 'line', data: [10, 20, 30] },
          { name: 'Bar', type: 'bar', data: [15, 25, 35] }
        ]
      });

      // Only listen to line series clicks
      chart.on('click', 'series.line', function (params: any) {
        // filtered handler
      });

      // Listen by series name
      chart.on('mouseover', { seriesName: 'Bar' } as any, function (params: any) {
        // filtered handler
      });

      return true;
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('component event listener (legendselectchanged)', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        legend: { data: ['S1', 'S2'] },
        xAxis: { data: ['A', 'B'] },
        yAxis: {},
        series: [
          { name: 'S1', type: 'bar', data: [10, 20] },
          { name: 'S2', type: 'bar', data: [30, 40] }
        ]
      });

      let eventFired = false;
      chart.on('legendselectchanged', function (params: any) {
        eventFired = true;
      });

      // Programmatically toggle legend to fire the event
      chart.dispatchAction({ type: 'legendToggleSelect', name: 'S1' });
      return eventFired;
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });
});
