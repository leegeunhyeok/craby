import { test } from '@e2e-dev/mobile';
import { expect } from 'e2e';

test('all test suites pass', async ({ app, screen }) => {
  await app.open();
  await screen.getByText('Run All Tests').tap();
  await expect(screen.getByText('(All passed)')).toBeVisible({ timeout: 30_000 });
});
