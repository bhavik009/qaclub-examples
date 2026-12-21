import { test, expect } from '@playwright/test';

test('GET /posts/1 returns expected post', async ({ request }) => {
  const response = await request.get('/posts/1');
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body).toMatchObject({
    id: 1,
    userId: 1,
  });
});
