import { test } from '@playwright/test';
import { positionMouse } from '../utils/positionMouse';

test('Mouse Action : Right Click', async ({ page }) => {
	await page.goto('https://vinothqaacademy.com/mouse-event/');
	await positionMouse(page, page.locator('#rightBtn'));
	await page.locator('#rightBtn').click({ button: 'right' });
	await page.waitForTimeout(1000);
	await page.getByRole('button', { name: 'Copy' }).click();
});

test('Mouse Action : Mouse hover', async ({ page }) => {
	await page.goto('https://vinothqaacademy.com/mouse-event/');
	await positionMouse(page, page.locator('#tooltipTarget'));
	await page.locator('#tooltipTarget').hover();
	await page.pause();
});
