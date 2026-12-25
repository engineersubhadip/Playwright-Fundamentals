import test, { Browser, chromium, Page } from '@playwright/test';

test('Third Test', async ({ page }) => {
	await page.goto('https://google.com'); // Hit the url
	const page3title: string = await page.title(); // Capture page title
	await page.waitForTimeout(5000); // wait statement
});
