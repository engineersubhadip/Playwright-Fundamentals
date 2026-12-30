import { test, Locator } from '@playwright/test';

test('Mouse hover : Intro', async ({ page }) => {
	await page.goto('https://vinothqaacademy.com/mouse-event/');
	await page.locator('#tooltipTarget').hover();
	await page.waitForTimeout(5000);
});

test('Mouse hover : Via Bounding box concept', async ({ page }) => {
	await page.goto('https://practice.expandtesting.com/hovers');
	const sampleuser: Locator[] = await page.locator('#core .container > div').all();
	for (let currentuser of sampleuser) {
		const currentposition = await currentuser.boundingBox();
		const targetX = currentposition!.x + currentposition!.width / 2;
		const targetY = currentposition!.y + currentposition!.height / 2;
		await page.mouse.move(targetX, targetY);
		await page.waitForTimeout(500);
	}
});
