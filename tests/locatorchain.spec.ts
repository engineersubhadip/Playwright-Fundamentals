import { test } from '@playwright/test';

test('Locator Chaining : Introduction', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);

	// Parent to child cascade : Appraoch 1
	await page
		.locator('#content')
		.locator('form')
		.locator('#input-firstname')
		.highlight();
	await page.waitForTimeout(5000);
	//   Parent to child cascade : Approach 2 [using getByRole()]
	await page
		.locator('#content')
		.locator('form')
		.getByRole('textbox', { name: '* First Name', exact: true })
		.highlight();
	await page.waitForTimeout(5000);
	//   Parent to child cascade : Approach 3 [using getByPlaceholder()]
	await page
		.locator('#content')
		.locator('form')
		.getByPlaceholder('First Name', { exact: true })
		.highlight();

	await page.waitForTimeout(6000);
});
