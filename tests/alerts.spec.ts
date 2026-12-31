import { test, Page } from '@playwright/test';

test('Handle alerts / pop-up / confirm : Intro', async ({ page }) => {
	// Register listener/s :-
	// 1. For Alert pop-up
	// 2. For Confirm pop-up
	// 3. For Prompt pop-up
	page.on('dialog', async (popup) => {
		if (popup.type() === 'alert') {
			// For alert based pop-up
			await popup.accept();
		} else if (popup.type() === 'confirm') {
			await popup.dismiss();
		} else if (popup.type() === 'prompt') {
			await popup.accept('I am entering a value'); // It will enter the string and then click OK button
			// await popup.dismiss(); // To just dismiss the pop-up
		}
	});

	await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
	await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
	await page.waitForTimeout(5000);
	await page.getByRole('button', { name: 'Click for JS Alert' }).click();
	await page.waitForTimeout(5000);
	await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
	await page.waitForTimeout(5000);
});
