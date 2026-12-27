import { Browser, BrowserContext, chromium, Page } from 'playwright';

(async () => {
	const browser: Browser = await chromium.launch({
		channel: 'chrome',
		headless: false,
		slowMo: 500,
	});
	const ctxt1: BrowserContext = await browser.newContext();
	const ctxt2: BrowserContext = await browser.newContext();
	const page1: Page = await ctxt1.newPage(); // Subhadip
	const page2: Page = await ctxt2.newPage(); // Somika
	await page1.goto('http://localhost:3000/');
	await page2.goto('http://localhost:3000/');

	// Enter user-names and join chat
	await page1.locator('#usernameInput').fill('Subhadip');
	await page1.locator('#joinBtn').click();

	await page2.locator('#usernameInput').fill('Somika');
	await page2.locator('#joinBtn').click();

	// Subhadip says hi
	await page1.locator('#messageInput').fill('Hi Somika');
	await page1.locator('#sendBtn').click();
	// Somika says hi
	await page2.locator('#messageInput').fill('Hi Subhadip');
	await page2.locator('#sendBtn').click();
})();
