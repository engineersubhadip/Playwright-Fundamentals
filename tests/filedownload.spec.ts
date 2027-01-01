import { test, Page, expect } from '@playwright/test';

test('Download file : Part 1', async ({ page }) => {
	await page.goto('https://the-internet.herokuapp.com/download');
	const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('link', { name: 'notes.txt' }).click()]);
	// 1. Make sure the download process is successfull
	expect(await download.failure()).toBeNull();
	// 2. get the file name
	const downloadedfilename: string = download.suggestedFilename();
	console.log('Downloaded file : ', downloadedfilename);
	// 3. Save the downloaded file, to a specific location
	await download.saveAs('./downloadedFiles/' + downloadedfilename);
	await page.waitForTimeout(5000);
});
