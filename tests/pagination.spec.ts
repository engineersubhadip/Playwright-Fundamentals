import { test, Page, Locator } from '@playwright/test';

async function searchusername(page: Page, targetname: string): Promise<void> {
	const locatorstatus: number = await page
		.locator('#dataTable > tbody > tr')
		.filter({ hasText: `${targetname}` })
		.count();
	if (locatorstatus) {
		console.log('Target found !');
		return;
	} else {
		// 2 Possibilities
		const nextbutton: Locator = page.locator('#pageButtons .arrow').nth(1);
		const nextbuttonstatusstillactive = (await nextbutton.getAttribute('disabled')) === null;
		console.log('Next button status : ', nextbuttonstatusstillactive);
		// In the last page next button is disabled, we will return
		if (nextbuttonstatusstillactive) {
			await nextbutton.click();
			await page.waitForTimeout(2000);
			await searchusername(page, targetname);
		} else {
			// Else we will recursively call this function
			console.log('Sorry we are unable to find the user_name....');
			return;
		}
	}
}

test('Pagination approach : 1', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
	await searchusername(page, 'drew1_patel');
	console.log('This statement'); // This will be executed at last
});
