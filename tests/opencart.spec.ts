import { test } from '@playwright/test';

test.use({ storageState: 'storageDetails.json' }); // This storage state will be used, for all the test('title', () => {}); we are writing in this particular *.spec.ts file

test('Open home page', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/account',
	);
	await page.waitForTimeout(5000);
});

test('Open cart page', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart',
	);
	await page.waitForTimeout(5000);
});
