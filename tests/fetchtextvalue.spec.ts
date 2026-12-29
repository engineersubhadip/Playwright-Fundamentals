import { test } from '@playwright/test';

test('Capturing value from Input; textarea; select fields', async ({
	page,
}) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	// Enter value in the first-name input box
	await page
		.getByRole('textbox', { name: 'First Name' })
		.pressSequentially('Somika', { delay: 500 });
	// Whatever we have entered, we want to validate that
	const enteredVal: string = await page
		.getByRole('textbox', { name: 'First Name' })
		.inputValue(); // We can capture value from I/P; textarea and select fields
	console.log(`Entered value : ${enteredVal}`);
});

test('Capturing specific attribute value', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	// Enter value in the first-name input box
	const idattr: string | null = await page
		.getByRole('textbox', { name: 'First Name' })
		.getAttribute('id');
	console.log(`Id Attr Value : ${idattr}`);
});

test('Capturing specific attribute value : Capture URL value for Forgotten Password', async ({
	page,
}) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	const forgotpasswordlink: string | null = await page
		.getByRole('link', { name: 'Forgotten Password', exact: true })
		.getAttribute('href');
	console.log(`Forgot Password link : ${forgotpasswordlink}`);
});

test('Capture inner text value', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	const headerText: string = await page
		.getByRole('heading', { name: 'Register Account', level: 1 })
		.innerText();
	console.log(`Header text : ${headerText}`);
});
