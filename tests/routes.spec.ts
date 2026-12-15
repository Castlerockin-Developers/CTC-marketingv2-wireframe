import { test, expect } from '@playwright/test';
import { ROUTES } from '../content/routes';

// every static route in the central map must resolve, so a renamed page can't leave dead links behind
const paths = Object.values(ROUTES).flatMap((v) => (typeof v === 'string' ? [v] : []));

test('every ROUTES path returns 200', async ({ request }) => {
  test.setTimeout(300_000); // dev server compiles each of ~40 routes on first hit
  const bad: string[] = [];
  for (const p of paths) if ((await request.get(p)).status() !== 200) bad.push(p);
  expect(bad).toEqual([]);
});
