import { BrowserContext, test, Page, Locator } from '@playwright/test';
import { positionMouse } from '../utils/positionMouse';

test('Mouse Action : Right Click', async ({ page }) => {
	await page.goto('https://vinothqaacademy.com/mouse-event/');
	await positionMouse(page, page.locator('#rightBtn'));
	await page.locator('#rightBtn').click({ button: 'right' });
	await page.waitForTimeout(1000);
	await page.getByRole('button', { name: 'Copy' }).click();
});

test('Mouse Action : Mouse hover', async ({ page }) => {
	await page.goto('https://vinothqaacademy.com/mouse-event/');
	await positionMouse(page, page.locator('#tooltipTarget'));
	await page.locator('#tooltipTarget').hover();
	await page.pause();
});

test('Mouse Action : Menu and sub-menu handling', async ({ browser }) => {
	const context: BrowserContext = await browser.newContext();
	const page1: Page = await context.newPage();
	await page1.goto('https://www.spicejet.com/');
	const page1title: string = await page1.title();
	console.log('Page 1 title at the beginning : ', page1title);
	await page1.locator('.i-pad-header-overlaped > div').filter({ hasText: 'Travel Policies' }).hover();
	const [page2] = await Promise.all([context.waitForEvent('page'), page1.locator("a[href*='PassengerRights']").click()]);
	await page2.waitForLoadState();
	await page2.bringToFront();
	const page2title: string = await page2.title();
	console.log('Page 2 title : ', page2title);
	await page2.close();
	await page1.bringToFront();
	console.log('Page 1 title at the end : ', page1title);
	await page1.waitForTimeout(5000);
});

test('Mouse Action : Drag and drop', async ({ page }) => {
	await page.goto('https://vinothqaacademy.com/mouse-event/');
	await page.locator('#dragItem').dragTo(page.locator('#dropZone'));
	const poststatus: string = await page.locator('#dragStatus').innerText();
	console.log('Post drang and drop status : ', poststatus);
	await page.waitForTimeout(5000);
});

test('Keyboard Action : Enter handling', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
	const productsearchbar: Locator = page.getByPlaceholder('Search');
	await productsearchbar.pressSequentially('Macbook', { delay: 100 });
	await productsearchbar.press('Enter');
	await page.waitForTimeout(5000);
});

test('Keyboard Action : Tab handle', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
	const productsearchbar: Locator = page.getByPlaceholder('Search');
	// Enter something to search for
	await productsearchbar.pressSequentially('Macbook');
	// Press the TAB
	await productsearchbar.press('Tab'); // This will move focus to the magnifying glass
	await page.waitForTimeout(2000);
	// Press the ENTER
	await productsearchbar.press('Enter');
	await page.waitForTimeout(5000);
});

test('Keyboard Action : TAB Sequence with the registration form : Only allowed to use TAB for the first field', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
	const firstnamelocator: Locator = page.getByPlaceholder('First Name');
	await firstnamelocator.pressSequentially('Samprti', { delay: 50 });
	await firstnamelocator.press('Tab');

	await page.keyboard.type('Waghmare');
	await page.keyboard.press('Tab');

	await page.keyboard.type('swgh@abc.com');
	await page.keyboard.press('Tab');

	await page.keyboard.type('2223334445');
	await page.keyboard.press('Tab');

	await page.keyboard.type('test123');
	await page.keyboard.press('Tab');

	await page.keyboard.type('test123');
	await page.keyboard.press('Tab');

	await page.keyboard.press('Tab');
	await page.keyboard.press('Tab');

	await page.keyboard.press('Space');

	await page.keyboard.press('Tab');

	await page.keyboard.press('Enter');

	await page.pause();
});
