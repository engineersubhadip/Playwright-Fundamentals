import test, { Browser, chromium, Page } from '@playwright/test';

test('Third Test', async () => {
	// I am not destructuring any properties
	const browser: Browser = await chromium.launch({
		channel: 'chrome',
		headless: false,
	}); // Open Browser
	const page: Page = await browser.newPage(); // create new page
	await page.goto('https://google.com'); // Hit the url
	const page3title: string = await page.title(); // Capture page title
	await page.waitForTimeout(5000); // wait statement
});
