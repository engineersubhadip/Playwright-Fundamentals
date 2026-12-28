import { test } from '@playwright/test';

test('Locator for Image', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	await page.pause();
	await page.getByAltText('naveenopencart', { exact: true }).click();
	await page.pause();
});
