import { test } from '@playwright/test';

test('Registration page test', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	//   Using accessibility method : Entering firstName in input box
	// .getByRole() : On input box
	// name is the label name
	await page.getByRole('textbox', { name: 'First Name' }).fill('Simon Unai');
	await page.pause();
	// .getByRole() : On radio button
	await page.getByRole('radio', { name: 'Yes' }).click();
	await page.pause();
});
