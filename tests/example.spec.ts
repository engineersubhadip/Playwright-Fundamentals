import { test, expect, Page, chromium, Browser } from '@playwright/test';

test('First test', async ({ page }) => {
	await page.goto('https:google.com');
	const pageTitle: string = await page.title();
	console.log(`Page title : ${pageTitle}`);
	const pageURL: string = page.url();
	console.log(`Page URL : ${pageURL}`);
});

test('Second Test', async ({ browser }) => {
	// How to  new browser page
	// Use case : By using this `browser` object, we will create multiple instances of the same browser, which are independent of each other
	const newPage: Page = await browser.newPage();
	await newPage.goto('https://google.com');
	const newPageTitle: string = await newPage.title();
	console.log(`New page title : ${newPageTitle}`);
});

test.only('Third Test', async () => {
	// I am not destructuring any properties
	const browser: Browser = await chromium.launch({
		channel: 'chrome',
		headless: false,
	}); // Open Browser
	const page: Page = await browser.newPage(); // create new page
	await page.goto('https://google.com'); // Hit the url
	const page3title: string = await page.title(); // Capture page title
	// console.log(`Page 3 title : ${page3title}`);
});
