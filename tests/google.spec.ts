import test from '@playwright/test';

test('Third Test', async ({ page }) => {
	await page.goto('https://google.com'); // Hit the url
	const pagetitle: string = await page.title(); // Capture page title
	console.log(`Page Title : ${pagetitle}`);
	await page.pause();
	const pageURL: string = page.url();
	console.log(`Page URL : ${pageURL}`);
	await page.pause();
});
