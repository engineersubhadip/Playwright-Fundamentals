import { test, Locator } from '@playwright/test';

test('Capture functional test data and issue tracker for selenium : Approach 1', async ({
	page,
}) => {
	await page.goto('https://qavbox.github.io/demo/webtable/');
	// Capture row number where Selenium is located
	const targettablerows: Locator[] = await page
		.locator('#table01 > tbody > tr')
		.all();

	for (let i = 0; i < targettablerows.length; i++) {
		const currRow: Locator = targettablerows[i];
		const targetRow: Locator = currRow.locator('a[href]');
		if ((await targetRow.count()) > 0) {
			// We are checking if child is indeed present inside parent or not
			const functiontestdata: string = await currRow
				.locator('td')
				.nth(1)
				.innerText();
			const issuetracker: string = await currRow
				.locator('td')
				.nth(3)
				.innerText();
			console.log(
				'Target functional test data : ',
				functiontestdata,
				' || Issue tracker : ',
				issuetracker,
			);
		}
	}
});
