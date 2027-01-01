import { test } from '@playwright/test';

/*
// Concept :-
1. Promise.all([P1, P2]) -> This will fire 2 calls parallely, initially both the promises are in PENDING state
2. In P2, once the click() operation happens, browser will immediately fire 'dialog' event.
3. Once the dialog, event is fired, P1 [in which we have reg the listener] resolves and the alert opens
4. Remember, at this point browser is frozen, unless we tackle the pop-up -> Meaning P2 is not yet resolved
5. So, if we do not handle this frozen browser situation, Promise.all() -> Will throw exception, since P2 will be in PENDING state.
6. Therefore, once P1 is resolved, using .then() we are accepting / closing the pop-up
7. Once that is done, browser is again un-frozen, and P2 will finally resolve.
*/

test('Handle alert via promise.all', async ({ page }) => {
	await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
	await Promise.all([
		page.waitForEvent('dialog').then(async (popup) => {
			console.log('Inside async code for pop-up handle....');
			await page.waitForTimeout(6000);
			await popup.accept();
		}),
		page.getByRole('button', { name: 'Click for JS Confirm' }).click(),
	]);
	await page.waitForTimeout(5000);
});
