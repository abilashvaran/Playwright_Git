import {test} from '@playwright/test'

test('title', async({page}) => {
  await page.goto('https://www.amazon.in/');
  await page.locator('//input[@id="twotabsearchtextbox"]').type('iPhone 18 pro');
  await page.locator('//input[@id="nav-search-submit-button"]').click();
  //await page.waitForTimeout(3000);
  await page.locator('//h2[contains(@aria-label,"Sponsored Ad - iPhone 18 Pro (1 TB) - Glacier")]').click();
  await page.waitForTimeout(1000);
})
