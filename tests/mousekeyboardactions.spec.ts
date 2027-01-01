import { test } from '@playwright/test';

test('Mouse Action : Right Click', async ({ page }) => {
	await page.goto('https://vinothqaacademy.com/mouse-event/');
	const boundingbox = await page.locator('#rightBtn').boundingBox();
	const targetX = boundingbox!.x + boundingbox!.width / 2;
	const targetY = boundingbox!.y + boundingbox!.height / 2;
	await page.mouse.move(targetX, targetY);
	await page.waitForTimeout(1000);
	await page.locator('#rightBtn').click({ button: 'right' });
	await page.waitForTimeout(1000);
	await page.getByRole('button', { name: 'Copy' }).click();
});
