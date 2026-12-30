import { test, Locator, Page } from '@playwright/test';

// Search via user-name
async function capturealltheuserdetails(page: Page, username: string): Promise<{ username: string; designation: string; employeename: string; status: string }> {
	const targetrow: Locator = page.locator('.table-container #resultTable tbody > tr').filter({ hasText: username });
	type userdetails = { username: string; designation: string; employeename: string; status: string };
	const userinfo: userdetails = {
		username: await targetrow.locator('td').nth(1).innerText(),
		designation: await targetrow.locator('td').nth(2).innerText(),
		employeename: await targetrow.locator('td').nth(3).innerText(),
		status: await targetrow.locator('td').nth(4).innerText(),
	};
	return userinfo;
}

test('Count total number of rows in a table', async ({ page }) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	const rowcount: number = await page.locator('#table02 tr').count();
	console.log('Total number of rows : ', rowcount);
});

test('Count total number of cols in a table', async ({ page }) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	const colcount: number = await page.locator('#table02 thead th').count();
	console.log('Total number of cols : ', colcount);
});

test('Click on all the checkboxes', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');
	const checkboxlocators: Locator[] = await page.locator('.table-container #resultTable tbody > tr td').getByRole('checkbox').all();

	for (let currEle of checkboxlocators) {
		await currEle.click();
		await page.waitForTimeout(500);
	}
});

test('Capture functional test data and issue tracker for selenium : Approach 1', async ({ page }) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	// Capture row number where Selenium is located
	const targettablerows: Locator[] = await page.locator('#table01 > tbody > tr').all();

	for (let i = 0; i < targettablerows.length; i++) {
		const currRow: Locator = targettablerows[i];
		const targetRow: Locator = currRow.locator('a[href]');
		if ((await targetRow.count()) > 0) {
			// We are checking if child is indeed present inside parent or not
			const functiontestdata: string = await currRow.locator('td').nth(1).innerText();
			const issuetracker: string = await currRow.locator('td').nth(3).innerText();
			console.log('Target functional test data : ', functiontestdata, ' || Issue tracker : ', issuetracker);
		}
	}
});

test('Capture functional test data and issue tracker for selenium : Optimized Approach', async ({ page }) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	// Capture row number where Selenium is located
	const targetrow: Locator = page.locator('#table01 > tbody > tr').filter({ hasText: 'Selenium' }); // I am filtering only that row, where it has Selenium
	// Capture functional test data
	const functionaltestdata: string | null = await targetrow.locator('td').nth(1).textContent();
	// Capture bug tracker data
	const bugtrackerdata: string | null = await targetrow.locator('td').nth(3).textContent();
	console.log('Functional test data : ', functionaltestdata, ' || Bug tracker data : ', bugtrackerdata);
});

test('Click on the Delete button corresponding to Selenium', async ({ page }) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	// Capture row number where Selenium is located
	await page.locator('#table01 > tbody > tr').filter({ hasText: 'Selenium' }).getByRole('button', { name: 'Delete' }).click();
	await page.waitForTimeout(5000);
});

test('Capture the age of Ashton Cox', async ({ page }) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	const userage: string = await page.locator('#table02 > tbody > tr').filter({ hasText: 'Ashton Cox' }).locator('td').nth(3).innerText();
	console.log('Age of Ashton Cox : ', userage);
});

test('Capture full data of Ashton Cox', async ({ page }) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	const userrow: Locator = page.locator('#table02 > tbody > tr').filter({ hasText: 'Ashton Cox' });
	type userdetailstype = { name: string; position: string; office: string; age: string; startdata: string; salary: string };
	const ashtoncox: userdetailstype = {
		name: await userrow.locator('td').first().innerText(),
		position: await userrow.locator('td').nth(1).innerText(),
		office: await userrow.locator('td').nth(2).innerText(),
		age: await userrow.locator('td').nth(3).innerText(),
		startdata: await userrow.locator('td').nth(4).innerText(),
		salary: await userrow.locator('td').last().innerText(),
	};
	console.log(ashtoncox);
});

test('Capture all the details of Amanda Clark and Ashley Rodriguez', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');
	const amandaclark = await capturealltheuserdetails(page, 'Amanda.Clark');
	const ashleyrodriguez = await capturealltheuserdetails(page, 'Ashley.Rodriguez');
	console.log('Amanda Clark : ', amandaclark, ' || Ashley Rodriguez : ', ashleyrodriguez);
});

test('Edit Ana Silva country from Brazil to Peru', async ({ page }) => {
	await page.goto('https://testing.qaautomationlabs.com/web-table.php');
	const targetrow: Locator = page.locator('[data-testid="webtable-table"] > tbody > tr').filter({ hasText: 'Ana Silva' });
	await targetrow.locator('td [title="Edit"]').click();
	await page.waitForTimeout(2000);
	await page.getByRole('textbox', { name: 'Edit Country' }).clear();
	await page.waitForTimeout(2000);
	await page.getByRole('textbox', { name: 'Edit Country' }).pressSequentially('Peru', { delay: 500 });
	await page.waitForTimeout(2000);
	await page.locator('td [title="Save"]').click();
	await page.waitForTimeout(2000);
});

test('Capture all the employees who are Office Managers', async ({ page }) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	const officemanagerdetails: string[] = await page.locator('#cont > #table02 > tbody > tr').filter({ hasText: 'Office Manager' }).allInnerTexts();
	console.log('Count : ', officemanagerdetails.length);
	console.log('Details : ', officemanagerdetails);
});
