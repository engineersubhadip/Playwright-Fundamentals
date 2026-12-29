import { test } from '@playwright/test';

test('Total link count on the page', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	await page.pause();
	const linkcount: number = await page.getByRole('link').count();
	console.log('Total link count ' + linkcount);
	await page.pause();
});
