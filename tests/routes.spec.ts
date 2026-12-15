import { test, expect } from '@playwright/test';
import { ROUTES } from '../content/routes';

// every static route in the central map must resolve, so a renamed page can't leave dead links behind
const paths = Object.values(ROUTES).filter((v): v is string => typeof v === 'string');

test('every ROUTES path returns 200', async ({ request }) => {
  const bad: string[] = [];
  for (const p of paths) if ((await request.get(p)).status() !== 200) bad.push(p);
  expect(bad).toEqual([]);
});
