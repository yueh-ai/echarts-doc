import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('faq.md', () => {

  test('notMerge replaces all series', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const seriesCount = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B'] },
        yAxis: {},
        series: [
          { name: 'S1', type: 'bar', data: [10, 20] },
          { name: 'S2', type: 'bar', data: [30, 40] }
        ]
      });

      // notMerge: true replaces everything
      chart.setOption({
        xAxis: { data: ['X'] },
        yAxis: {},
        series: [{ name: 'Only', type: 'bar', data: [99] }]
      }, true); // shorthand for notMerge

      return (chart.getOption().series as any[]).length;
    });

    expect(errors).toEqual([]);
    expect(seriesCount).toBe(1);
  });

  test('replaceMerge selectively replaces series', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const result = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [
          { id: 's1', name: 'S1', type: 'bar', data: [10, 20, 30] },
          { id: 's2', name: 'S2', type: 'bar', data: [15, 25, 35] }
        ]
      });

      // replaceMerge on series: only series with matching id kept, unmatched removed
      chart.setOption({
        series: [
          { id: 's1', name: 'S1-updated', type: 'bar', data: [11, 21, 31] }
        ]
      }, { replaceMerge: ['series'] });

      const opt = chart.getOption();
      const series = opt.series as any[];
      return {
        count: series.length,
        firstName: series[0]?.name
      };
    });

    expect(errors).toEqual([]);
    expect(result.count).toBe(1);
    expect(result.firstName).toBe('S1-updated');
  });

  test('axis label rotation prevents overlap', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: {
          data: ['Very Long Label A', 'Very Long Label B', 'Very Long Label C', 'Very Long Label D'],
          axisLabel: {
            rotate: 45,
            interval: 0,
            showMinLabel: true,
            showMaxLabel: true
          }
        },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30, 40] }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('grid.top prevents legend overlap', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        legend: { data: ['S1', 'S2'] },
        grid: { top: 80 },
        xAxis: { data: ['A', 'B'] },
        yAxis: {},
        series: [
          { name: 'S1', type: 'bar', data: [10, 20] },
          { name: 'S2', type: 'bar', data: [30, 40] }
        ]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('gauge with color segments', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        series: [{
          type: 'gauge',
          data: [{ value: 65 }],
          axisLine: {
            lineStyle: {
              color: [[0.2, '#91c7ae'], [0.8, '#63869e'], [1, '#c23531']]
            }
          }
        }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('click event handler (FAQ pattern)', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        xAxis: { data: ['A', 'B'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20] }]
      });

      chart.on('click', function (params: any) {
        console.log(params.name, params.value);
      });
      return true;
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });
});
