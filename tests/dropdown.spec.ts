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
