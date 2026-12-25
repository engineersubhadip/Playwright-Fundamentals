import { test, expect, Page } from '@playwright/test';

test.skip('has title', async ({ page }) => {
	await page.goto('https://playwright.dev/');

	// Expect a title "to contain" a substring.
	await expect(page).toHaveTitle(/Playwright/);
});

test.skip('get started link', async ({ page }) => {
	await page.goto('https://playwright.dev/');

	// Click the get started link.
	await page.getByRole('link', { name: 'Get started' }).click();

	// Expects page to have a heading with the name of Installation.
	await expect(
		page.getByRole('heading', { name: 'Installation' }),
	).toBeVisible();
});

test('Third test', async ({ page }) => {
	await page.goto('https:google.com');
	const pageTitle: string = await page.title();
	console.log(`Page title : ${pageTitle}`);
	const pageURL: string = page.url();
	console.log(`Page URL : ${pageURL}`);
});

test.only('Fourth Test', async ({ browser }) => {
	// How to  new browser page
	// Use case : By using this `browser` object, we will create multiple instances of the same browser, which are independent of each other
	const newPage: Page = await browser.newPage();
	await newPage.goto('https://google.com');
	const newPageTitle: string = await newPage.title();
	console.log(`New page title : ${newPageTitle}`);
});
