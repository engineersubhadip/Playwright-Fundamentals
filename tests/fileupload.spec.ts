import { test, Page } from '@playwright/test';

test('Single file upload', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
	await page.locator('#single-file').setInputFiles('C:/Users/Subhadip/Downloads/http-vs-websocket.png');
	await page.waitForTimeout(5000);
});

test('Multi file upload', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
	await page.locator('#multi-file').setInputFiles(['C:/Users/Subhadip/Downloads/http-vs-websocket.png', 'C:/Users/Subhadip/Downloads/Playwright Architecture Documentation.pdf']);
	await page.waitForTimeout(5000);
});
