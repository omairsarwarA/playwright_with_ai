// api-mock.spec.ts
import { test, expect } from '@playwright/test';

// ─────────────────────────────────────────────
// 1. FULLY MOCK an API route (intercept & replace)
// ─────────────────────────────────────────────
test('mock: replace real API response entirely', async ({ page }) => {
  // Intercept GET /posts and return fake data
  await page.route('**/posts', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { id: 1, title: 'Mocked Post', body: 'This came from the mock, not the server', userId: 1 },
      ]),
    });
  });

  await page.goto('https://jsonplaceholder.typicode.com/posts');

  // The page now shows the mocked response
  const content = await page.locator('body').textContent();
  expect(content).toContain('Mocked Post');
  expect(content).not.toContain('sunt aut facere'); // real API first post title
});


// ─────────────────────────────────────────────
// 2. MODIFY the real API response (fetch → tweak → fulfill)
// ─────────────────────────────────────────────
test('mock: fetch real data, then modify it', async ({ page }) => {
  await page.route('**/posts/1', async (route) => {
    // Let the real request go through
    const response = await route.fetch();
    const realData = await response.json();

    // Mutate what you need
    realData.title = '⚡ Injected Title';
    realData._mocked = true;

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(realData),
    });
  });

  await page.goto('https://jsonplaceholder.typicode.com/posts/1');
  const content = await page.locator('body').textContent();
  expect(content).toContain('⚡ Injected Title');
});


// ─────────────────────────────────────────────
// 3. MOCK an error response (simulate 500 / network failure)
// ─────────────────────────────────────────────
test('mock: simulate server error', async ({ page }) => {
  await page.route('**/posts', (route) => {
    route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Internal Server Error' }),
    });
  });

  const response = await page.evaluate(async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return {
      status: res.status,
      body: await res.json(),
    };
  });

  expect(response.status).toBe(500);
  expect(response.body.error).toBe('Internal Server Error');
});


// ─────────────────────────────────────────────
// 4. MOCK only POST requests, pass GET through
// ─────────────────────────────────────────────
test('mock: intercept POST, pass GET through', async ({ page }) => {
  await page.route('**/posts', async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ id: 999, title: 'Mocked Created Post' }),
      });
    } else {
      await route.continue(); // real GET goes through
    }
  });

  // Real GET (not intercepted)
  const getRes = await page.evaluate(async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return { status: res.status, body: await res.json() };
  });
  expect(getRes.status).toBe(200);
  expect(getRes.body.length).toBeGreaterThan(1); // real data

  // Mocked POST
  const postRes = await page.evaluate(async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'New Post', body: 'Body', userId: 1 }),
    });
    return { status: res.status, body: await res.json() };
  });

  expect(postRes.status).toBe(201);
  expect(postRes.body.id).toBe(999); // our mock id
});


// ─────────────────────────────────────────────
// 5. ADD DELAY to simulate slow network
// ─────────────────────────────────────────────
test('mock: simulate slow API (latency)', async ({ page }) => {
  await page.route('**/posts/1', async (route) => {
    await new Promise((res) => setTimeout(res, 2000)); // 2s delay
    const response = await route.fetch();
    const body = await response.body();
    await route.fulfill({
      status: response.status(),
      headers: response.headers(),
      body,
    });
  });

  const start = Date.now();
  const res = await page.evaluate(async () => {
    const r = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    return { status: r.status, body: await r.json() };
  });
  expect(Date.now() - start).toBeGreaterThan(1900);
  expect(res.status).toBe(200);
});


// ─────────────────────────────────────────────
// 6. INTERCEPT using page.on('request') for logging
// ─────────────────────────────────────────────
test('observe: log all API calls without blocking', async ({ page }) => {
  const requests = [];

  page.on('request', (req) => {
    if (req.url().includes('jsonplaceholder')) {
      requests.push(`${req.method()} ${req.url()}`);
    }
  });

  await page.goto('https://jsonplaceholder.typicode.com/posts/1');
  console.log('Captured requests:', requests);
  expect(requests.length).toBeGreaterThan(0);
});