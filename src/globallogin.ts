import { Browser, chromium, Page } from 'playwright';

(async () => {
	const browser: Browser = await chromium.launch({
		channel: 'chrome',
		headless: true,
		slowMo: 500,
	});
	const page: Page = await browser.newPage();
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=account/login',
	);
	await page.locator('#input-email').fill('janedoe@abc.com');
	await page.locator('#input-password').fill('test123');
	await page.locator('[value="Login"]').click();
	await page.waitForSelector('[title="naveenopencart"]');

	// Store the storage state
	// The storage state method will store all the login details inside the storageDetails.json file
	await page.context().storageState({ path: 'storageDetails.json' });
	await browser.close();
})();
