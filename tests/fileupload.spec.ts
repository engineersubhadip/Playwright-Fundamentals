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

test('File upload, where type = file is not provided', async ({ page }) => {
	await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
	const [filechooser] = await Promise.all([page.waitForEvent('filechooser'), page.locator('#custom-upload-btn').click()]);
	await filechooser.setFiles(['C:/Users/Subhadip/Downloads/81-F(MED)WB.pdf', 'C:/Users/Subhadip/Downloads/http-vs-websocket.png']);
	await page.waitForTimeout(5000);
});
