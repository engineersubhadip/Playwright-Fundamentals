import { test } from '@playwright/test';

test('Back and Forward button simulation', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/login',
	);
	const page1title: string = await page.title();
	console.log(`Page 1 title : ${page1title}`);
	await page.goto('https://www.google.com/');
	const page2title: string = await page.title();
	console.log(`Page 2 title : ${page2title}`);
	await page.waitForTimeout(5000);
	await page.goBack();
	await page.waitForTimeout(5000);
	await page.goForward();
	// Refresh the page
	await page.reload();
});
