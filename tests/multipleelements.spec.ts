import { Locator, test } from '@playwright/test';

test('Total link count on the page', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	await page.pause();
	const linkcount: number = await page.getByRole('link').count();
	console.log('Total link count ' + linkcount);
	await page.pause();
});

test('Capture all the links on the page', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	const linkLocator: Locator[] = await page.locator('a').all();
	const alllinks: (string | null)[] = await Promise.all(
		linkLocator.map(async (ele) => {
			const currLink: string | null = await ele.getAttribute('href');
			return currLink;
		}),
	);
	console.log('All links : ' + alllinks);
	console.log('Total number of links : ' + alllinks.length);
});
