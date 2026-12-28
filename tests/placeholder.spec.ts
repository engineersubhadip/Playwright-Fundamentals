import { test } from '@playwright/test';

test('Accessibility based Locator : getByPlaceholder', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	await page.pause();
	await page
		.getByPlaceholder('First Name')
		.pressSequentially('Somika', { delay: 500 });
	await page.pause();
});
