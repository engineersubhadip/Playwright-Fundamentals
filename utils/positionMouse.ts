import { Locator, Page } from '@playwright/test';

async function positionMouse(page: Page, locator: Locator) {
	const boundingbox = await locator.boundingBox();
	const targetX = boundingbox!.x + boundingbox!.width;
	const targetY = boundingbox!.y + boundingbox!.height;
	await page.mouse.move(targetX, targetX);
	await page.waitForTimeout(1000);
}

export { positionMouse };
