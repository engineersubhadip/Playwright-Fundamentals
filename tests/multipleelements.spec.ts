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

test('Iterate and capture the link for Forgotten Password', async ({
	page,
}) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	const linkLocator: Locator[] = await page.locator('a').all();

	for (let i = 0; i < linkLocator.length; i++) {
		const currentLocatorText: string = await linkLocator[i].innerText();
		const currentLocatorLink: string | null =
			await linkLocator[i].getAttribute('href');
		if (currentLocatorText === 'Forgotten Password') {
			console.log('Target link : ' + currentLocatorLink);
			break;
		}
	}
});

test('Iterate and capture the link for Forgotten Password: and click on it', async ({
	page,
}) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	const linkLocator: Locator[] = await page.locator('a').all();

	for (let i = 0; i < linkLocator.length; i++) {
		const currentLocatorText: string = await linkLocator[i].innerText();
		if (currentLocatorText === 'Forgotten Password') {
			await linkLocator[i].click();
			break;
		}
	}
});

test('Iterate and capture the link for Forgotten Password: and click on it Using filter', async ({
	page,
}) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/register',
	);
	const linkLocator: Locator = page
		.locator('a')
		// .filter({ hasText: 'Forgotten Password' });
		.filter({ has: page.locator('[href*="account/forgot"]') });
});
