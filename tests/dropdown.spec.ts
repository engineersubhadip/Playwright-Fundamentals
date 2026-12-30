import { test } from '@playwright/test';

test('Dropdown handling : Select Based', async ({ page }) => {
	await page.goto('https://testing.qaautomationlabs.com/select-dropdown.php');
	// Select by visible text
	await page.locator('#fruitDropdown').selectOption({ label: 'Banana' });
	await page.waitForTimeout(4000);
	// Select by value attributte
	await page.locator('#fruitDropdown').selectOption({ value: 'Mango' });
	await page.waitForTimeout(4000);
	// Whichever value we selected, we want to capture that
	const selectedval: string = await page.locator('#fruitDropdown').inputValue();
	console.log('Latest selected value : ', selectedval);
});

test('Fill up the form consisting of all element types', async ({ page }) => {
	await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php');
	await page.getByPlaceholder('First Name').pressSequentially('Somika', { delay: 500 });
	const enteredfirstname: string = await page.getByPlaceholder('First Name').inputValue();
	console.log('First name entered : ', enteredfirstname);
	await page.getByPlaceholder('name@example.com').pressSequentially('somika@abc.com', { delay: 500 });
	const enteredemailaddress: string = await page.getByPlaceholder('name@example.com').inputValue();
	console.log('Entered email address : ', enteredemailaddress);
	await page.locator('label[for="gender"] + div input[type="radio"]').nth(1).click();
	await page.waitForTimeout(2000);
	await page.getByRole('textbox', { name: 'Mobile(10 Digits):' }).pressSequentially('1234567890', { delay: 500 });
	const enteredphonenumber: string = await page.getByRole('textbox', { name: 'Mobile(10 Digits):' }).inputValue();
	console.log('Entered phone number : ', enteredphonenumber);
	await page.waitForTimeout(2000);
	/* : Need to check this, auto focus on typing ....
	await page.locator('#dob').pressSequentially('12122009', { delay: 1000 });
	await page.waitForTimeout(2000);
	*/
	await page.locator('label[for="hobbies"] + div input[type="checkbox"]').nth(0).check();
	await page.waitForTimeout(2000);
	await page.locator('label[for="hobbies"] + div input[type="checkbox"]').nth(1).check();
	await page.waitForTimeout(2000);
	await page.getByRole('textbox', { name: 'Currend Address' }).pressSequentially('72 Marathalli Road\nBangalore:70065', { delay: 70 });
	await page.waitForTimeout(500);
	await page.locator('#state').selectOption({ label: 'Rajasthan' });
	await page.waitForTimeout(2000);
	await page.locator('#city').selectOption({ value: 'Agra' });
	await page.waitForTimeout(2000);
});

test('Non-Select based drop-down', async ({ page }) => {
	await page.goto('https://seleniumpractise.blogspot.com/2016/08/bootstrap-dropdown-example-for-selenium.html');
	// Step 1 : Click on the drop-down, to display the list
	await page.locator('#menu1').click();
	// Step 2 : Choose common locator, and filter via the target element
	await page.locator('li[role="presentation"]').filter({ hasText: 'JavaScript' }).click();
});

test('Auto-suggest drop-down', async ({ page }) => {
	await page.goto('https://www.google.com/');
	await page.locator('textarea[aria-label="Search"]').pressSequentially('Premier League', { delay: 100 });
	await page.locator('ul[role="listbox"] > li').filter({ hasText: 'premier league standings' }).highlight();
});
