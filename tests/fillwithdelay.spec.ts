import { test } from '@playwright/test';

test('Fill with delay demo', async ({ page }) => {
	await page.goto(
		'https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42',
	);
	await page.pause();
	await page
		.getByRole('textbox', { name: 'Textarea' })
		.pressSequentially('ABC Housing complex', { delay: 500 });
	await page.pause();
});
