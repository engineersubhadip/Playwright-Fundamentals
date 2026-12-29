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

test('Locator Chaining', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);

	// Filling up the First Name
	await page
		.locator('#content')
		.locator('form')
		.locator('#input-firstname')
		.pressSequentially('Somika', { delay: 500 });
	await page.waitForTimeout(3000);
	// Checking the check box
	await page.locator('.buttons > .pull-right').getByRole('checkbox').check();
	await page.waitForTimeout(3000);
	// I want to click on the Login button which is appearing on the side-panel
	await page
		.locator('#column-right > .list-group')
		.getByRole('link', { name: 'Login' })
		.click();
	await page.waitForTimeout(6000);
});
