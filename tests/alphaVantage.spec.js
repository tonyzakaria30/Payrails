import { test, expect, request } from '@playwright/test';

const baseUrl = 'https://www.alphavantage.co/query';
const apiKey = process.env.ALPHA_VANTAGE_API_KEY;

test.describe('AlphaVantage API', () => {
  let apiContext;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await request.newContext();
  });

  test('Valid symbol returns correct data', async () => {
    const res = await apiContext.get(baseUrl, {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: 'IBM',
        apikey: apiKey,
      },
    });

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body['Global Quote']).toBeDefined();
    expect(body['Global Quote']['01. symbol']).toBe('IBM');
  });

  test('Invalid symbol returns empty Global Quote', async () => {
    const res = await apiContext.get(baseUrl, {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: 'INVALID123',
        apikey: apiKey,
      },
    });

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body['Global Quote']).toEqual({});
  });

  test('Missing API key returns error message', async () => {
    const res = await apiContext.get(baseUrl, {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: 'IBM',
      },
    });

    expect([200, 403]).toContain(res.status());
    const body = await res.text();
    expect(body).toMatch(/Error Message|Note/);
  });

  test('Response is fast', async () => {
    const start = Date.now();
    const res = await apiContext.get(baseUrl, {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: 'IBM',
        apikey: apiKey,
      },
    });
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(3000);
  });

  test('Content-Type is application/json', async () => {
    const res = await apiContext.get(baseUrl, {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: 'IBM',
        apikey: apiKey,
      },
    });

    expect(res.headers()['content-type']).toContain('application/json');
  });
});
