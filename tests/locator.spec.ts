import { test } from '@playwright/test';

test('Input box and button locator', async ({ page }) => {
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
		.getByRole('heading', { name: 'Register Account', level: 1 }) // level 1 means <h1>
		.textContent();
	console.log('Page Header : ' + pageheader);
	await page.pause();
});

test('Radio button and checkbox locator', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	await page.pause();
	await page.getByRole('radio', { name: 'Yes' }).click();
	await page.pause();
	await page.getByRole('checkbox').click();
	await page.pause();
	await page.getByRole('radio').last().click();
	await page.pause();
});

test('Link Based cases', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	await page.pause();
	await page
		.getByRole('link', { name: 'Forgotten Password', exact: true })
		.click();
	await page.pause();
});

test('text area based', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42',
	);
	await page.pause();
	await page
		.getByRole('textbox', { name: '* Textarea' })
		.fill('64 Marathali\nNear Petrol Pump\nBangalore');
	await page.pause();
});

test('Calendar', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42',
	);
	await page.pause();
	const currentDate: string | null = await page
		.getByRole('textbox', { name: '* Date', exact: true })
		.getAttribute('value'); // .getAttribute('value') : We are capturing the attribute value of the HTML element
	await page.pause();
	console.log(`Current Date : ${currentDate}`);
	await page.pause();
});
