import { test } from '@playwright/test';

test('Locator Chaining : Introduction', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	// Parent to child cascade
	await page
		.locator('#content')
		.locator('form')
		.locator('#input-firstname')
		.highlight();
	await page.waitForTimeout(6000);
});
