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

async function markrecords(page: Page, targetname: string): Promise<void> {
	const targetrows: Locator[] = await page
		.locator('#dataTable > tbody > tr')
		.filter({ hasText: `${targetname}` })
		.all();
	if (targetrows.length) {
		for (let currRow of targetrows) {
			await currRow.locator('input[type="checkbox"]').check();
			await page.waitForTimeout(1000);
		}
	}
	// At this point, our target task is completed on the i-th page
	// 2 scenarios play out
	// 1 : We are in the last page -> We will return
	// 2 : We are in the middle page -> We will recursively call this function
	const nextButton: Locator = page.locator('#pageButtons > button:last-child');
	const nextButtonActiveStatus = (await nextButton.getAttribute('disabled')) === null;

	if (nextButtonActiveStatus) {
		await nextButton.click();
		await page.waitForTimeout(1500);
		await markrecords(page, targetname);
	} else {
		console.log('We are done with the task....goodbye !');
		return;
	}
}

test('Pagination approach : 1 : Check if record is found or not', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
	await searchusername(page, 'drew1_patel');
	console.log('This statement'); // This will be executed at last
});

// HW 2 : Check all the users that match the username
test('Mark all the records, which match the user-name', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
	await markrecords(page, 'john_doe');
});
