import { test } from '@playwright/test';

test('Registration page test', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	//   Using accessibility based locators : Entering firstName in input box
	// .getByRole() : On input box
	// name is the label name
	await page.getByRole('textbox', { name: 'First Name' }).fill('Simon');
	await page.pause();
	await page.getByRole('textbox', { name: 'Last Name' }).fill('Unai');
	await page.pause();
	await page.getByRole('textbox', { name: 'E-Mail' }).fill('testunai@avc.com');
	await page.pause();
	await page.getByRole('textbox', { name: 'Telephone' }).fill('222222222');
	await page.pause();
	/*
	await page.getByRole('textbox', { name: 'Password' }).fill('test123');
	await page.pause();
	await page
		.getByRole('textbox', { name: 'Password Confirm' })
		.fill('test123');
	await page.pause();
	// .getByRole() : On radio button
	await page.getByRole('radio', { name: 'Yes' }).click();
	await page.pause();
	// getByRole() : On checkbox
	await page
		.getByRole('checkbox', {
			name: 'I have read and agree to the Privacy Policy',
		})
		.check();
	await page.pause();
   */
	// getByRole() : On button
	await page.getByRole('button', { name: 'Continue' }).click();
	await page.pause();
});

test('Login page test', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/login',
	);
	await page.pause();
	// Accessibility selector :-
	// getByRole on links
	await page.getByRole('link', { name: 'Forgotten Password' }).nth(0).click();
	await page.pause();
});

test('Heading based locator', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	await page.pause();
	const pageheader: string | null = await page
		.getByRole('heading', { name: 'Register Account' })
		.textContent();
	console.log('Page Header : ' + pageheader);
	await page.pause();
});
