import { test, expect, Page } from '@playwright/test';
import path from 'path';

const testPageUrl = 'file://' + path.resolve(__dirname, '../test-page.html');

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
}

test.describe('option-structure.md', () => {

  test('color palette applies to multiple series', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        color: ['#c23531', '#2f4554', '#61a0a8'],
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [
          { type: 'bar', data: [10, 20, 30] },
          { type: 'bar', data: [15, 25, 35] },
          { type: 'bar', data: [5, 10, 15] }
        ]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('linear gradient color', async ({ page }) => {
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
                { offset: 0, color: 'red' },
                { offset: 1, color: 'blue' }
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

  test('radial gradient color', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        series: [{
          type: 'pie',
          data: [{ value: 50, name: 'A' }, { value: 50, name: 'B' }],
          itemStyle: {
            color: {
              type: 'radial',
              x: 0.5, y: 0.5, r: 0.5,
              colorStops: [
                { offset: 0, color: '#f7f8fa' },
                { offset: 1, color: '#cdd0d5' }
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

  test('responsive media queries', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        baseOption: {
          xAxis: { data: ['A', 'B', 'C'] },
          yAxis: {},
          legend: { data: ['Sales'] },
          series: [{ name: 'Sales', type: 'bar', data: [10, 20, 30] }]
        },
        media: [
          {
            query: { maxWidth: 500 },
            option: {
              legend: { orient: 'vertical', right: 10, top: 'center' }
            }
          },
          {
            query: { minWidth: 501 },
            option: {
              legend: { orient: 'horizontal' }
            }
          }
        ]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('timeline with multiple options', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        timeline: {
          data: ['2015', '2016', '2017'],
          autoPlay: false,
          playInterval: 2000
        },
        options: [
          { title: { text: '2015' }, xAxis: { data: ['A', 'B'] }, yAxis: {}, series: [{ type: 'bar', data: [10, 20] }] },
          { title: { text: '2016' }, xAxis: { data: ['A', 'B'] }, yAxis: {}, series: [{ type: 'bar', data: [30, 40] }] },
          { title: { text: '2017' }, xAxis: { data: ['A', 'B'] }, yAxis: {}, series: [{ type: 'bar', data: [50, 60] }] }
        ]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('animation configuration', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        animation: true,
        animationDuration: 500,
        animationEasing: 'cubicOut',
        xAxis: { data: ['A', 'B', 'C'] },
        yAxis: {},
        series: [{ type: 'bar', data: [10, 20, 30] }]
      });
      return !!document.querySelector('#chart canvas');
    });

    expect(errors).toEqual([]);
    expect(ok).toBe(true);
  });

  test('backgroundColor solid and darkMode', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(testPageUrl);

    const ok = await page.evaluate(() => {
      const chart = echarts.init(document.getElementById('chart')!);
      chart.setOption({
        darkMode: true,
        backgroundColor: '#1a1a2e',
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
