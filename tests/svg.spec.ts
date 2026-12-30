import { test, Locator } from '@playwright/test';

test('SVG element : Introduction', async ({ page }) => {
	await page.goto('https://www.flipkart.com/');
	await page.waitForTimeout(5000); // To remove pop-up on landing
	await page.locator('form[action="/search"]').getByPlaceholder('Search for Products, Brands and More', { exact: true }).pressSequentially('Apple Macbook 16', { delay: 200 });
	await page.locator('button[title="Search for Products, Brands and More"][type="submit"] > svg[fill="none"]').click();
	await page.waitForTimeout(5000);
});

test('Print all the class values for the list of elements', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');
	(await page.locator('.table-container > #resultTable > tbody > tr').all()).forEach(async (currlocator: Locator) => {
		const currentclassvalue: string | null = await currlocator.getAttribute('class');
		console.log('Current class value : ', currentclassvalue);
	});
});
