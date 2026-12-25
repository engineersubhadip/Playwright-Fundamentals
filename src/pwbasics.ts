import { Browser, chromium, firefox, Page, webkit } from 'playwright';

// IIFE : config file is not applicable here
(async () => {
	/* : Chromium Based Browsers
	// const browser: Browser = await chromium.launch({
	// 	channel: 'chrome',
	// 	headless: false,
	// });
	// const browser: Browser = await chromium.launch({
	// 	channel: 'msedge',
	// 	headless: false,
	// });
	// const browser: Browser = await chromium.launch({
	// 	channel: 'chromium', // CFT
	// 	headless: false,
	// });
	*/
	/*
	// Firefox launch : Nightly Build browser [Custom Firefox]
	const browser: Browser = await firefox.launch({ headless: false });
	*/
	// Safari Launch : webkit browser [Custom Safari]
	const browser: Browser = await webkit.launch({ headless: false });
	const page: Page = await browser.newPage();
	await page.goto('https://google.com');
	const pagetitle: string = await page.title();
	console.log(`Page title : ${pagetitle}`);
	const pageurl: string = page.url();
	console.log(`Page url : ${pageurl}`);
	browser.close();
})();
