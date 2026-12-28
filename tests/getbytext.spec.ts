import { test } from '@playwright/test';

test('getByText Demo', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	await page.getByText('Register Account', { exact: true }).click();
});
