import { test, Page, BrowserContext, Locator } from '@playwright/test';

/*
Concept :-
1. Promise.all([P1, P2]) -> This will fire 2 promises parallely. Initially both the promises are in Pending state.
2. Once, we click the <a> and browser fires the 'page' event, immediately P1 resolves
3. But the parent parent is still active, meaning we can still do operations on it. Meaning click will resolve(); regardless of whatever happens for child page.
*/

test('Multi tab [2] : Intro', async ({ browser }) => {
	const context: BrowserContext = await browser.newContext();
	const page1: Page = await context.newPage();
	await page1.goto('https://orangehrm.com/');
	console.log('Page 1 title ', await page1.title());
	/*
   1. Whenever we open a new tab / page in browser, a "page" event gets triggered in the browser context
   2. We need to register a listener in the browser context, which will wait for the "page" event to get trigger
   3. Once that happens, we will be able to capture the new Page
   */
	const [page2] = await Promise.all([context.waitForEvent('page'), page1.getByRole('link', { name: 'About Us' }).click()]);
	// Check how many pages are currently opened in the context
	const totalpagesopened: number = context.pages().length;
	console.log('We have currenly : ' + totalpagesopened + ' opened');
	// Make sure, page 2 is loaded entirely [i.e. all the resources, network calls, css, images etc.]
	await page2.waitForLoadState();
	// Currently PW, focus is on page1, we need to switch its focus to page2
	await page2.bringToFront();
	console.log('Page 2 title ', await page2.title());
	await page2.close();
	// Currently PW, focus is on page2, we need to switch its focus to page1
	await page1.bringToFront();
	console.log('Page 1 title ', await page1.title());

	await page1.waitForTimeout(5000);
});

test('Multi tab [n]', async ({ browser }) => {
	const context: BrowserContext = await browser.newContext();
	const parentPage: Page = await context.newPage();
	await parentPage.goto('https://orangehrm.com/');
	// We need to iterate on all the links in the footer
	// Go to each page, and print its title
	const linkslocator: Locator[] = await parentPage.locator('.footer-main-section > .container > .row > div:nth-child(2) > .row > div a').all();
	console.log('Parent page title in the very beginning : ', await parentPage.title());
	await parentPage.waitForTimeout(5000);
	for (let currentLink of linkslocator) {
		const [childPage] = await Promise.all([context.waitForEvent('page'), currentLink.click()]);
		const totalpagesopened: number = context.pages().length;
		console.log('Currently we have : ', totalpagesopened, ' pages opened');
		// await childPage.waitForLoadState(); // wait until the child page is completely loaded in the browser context
		await childPage.bringToFront(); // Bring the focus to child page from parent page
		const childpagetitle: string = await childPage.title();
		console.log('Child Page title : ', childpagetitle);
		await childPage.close();
		await parentPage.bringToFront();
	}
	console.log('Parent page title in the very end : ', await parentPage.title());
	await parentPage.waitForTimeout(5000);
});

test('Multi Tab [n] : Best Approach', async ({ browser }) => {
	const context: BrowserContext = await browser.newContext();
	const parentpage: Page = await context.newPage();
	await parentpage.goto('https://orangehrm.com/');
	const targetlinks = [parentpage.getByRole('link', { name: 'About Us' }), parentpage.getByRole('link', { name: 'Press Releases' }), parentpage.getByRole('link', { name: 'News Articles' }), parentpage.getByRole('link', { name: 'CS & Support' })];

	console.log('Before doing anything parent page title : ', await parentpage.title());

	// Step1 : Click each link, and capture its page ref
	const childpagecontext: Page[] = [];
	for (let currentLink of targetlinks) {
		const [childpage] = await Promise.all([context.waitForEvent('page'), currentLink.click()]);
		childpagecontext.push(childpage);
	}

	// Step2 : Iterate on each child page ref -> Bring them to focus -> Print its title and close it
	for (let runningpagecontext of childpagecontext) {
		await runningpagecontext.waitForLoadState();
		await runningpagecontext.bringToFront();
		const runningpagetitle: string = await runningpagecontext.title();
		console.log('Running page title : ', runningpagetitle);
		await runningpagecontext.waitForTimeout(2000);
		await runningpagecontext.close();
	}
	// Step3 : At this point all child tabs are now closed
	// Lets now bring parent page to front and print its title
	await parentpage.bringToFront();
	console.log('Finally parent page title : ', await parentpage.title());
	await parentpage.waitForTimeout(5000);
});
