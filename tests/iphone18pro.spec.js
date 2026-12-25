import { test, expect } from '@playwright/test';

// test('iPhone 18 Pro', async ({ page }) => {

//   await page.goto('https://www.amazon.in/');
//   await page.type('//input[@id="twotabsearchtextbox"]', 'iPhone 18 Pro');
//   await page.click('//input[@type="submit"]');
//   //await page.waitForLoadState();
//   const prod = await page.locator('//h2[contains(@aria-label,"iPhone 18 Pro") and not( contains(text(), "Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[contains(@class,"a-size-small")]');
//   //const prod =await page.locator('//h2[contains(@aria-label,"iPhone 18 Pro") and not( contains(text(), "Pro Max"))]');
//   const productRating = await Math.max(...await prod.allTextContents());
//   console.log("Maximum Product Rating:", productRating);
//   const cart = await page.locator(`//h2[contains(@aria-label,"iPhone 18 Pro") and not(contains(text(),"Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"][.//span[contains(@class,"a-size-small") and normalize-space()="${productRating}"]]/..//*[@name="submit.addToCart"]`);
//   await cart.first().click();
//   await page.waitForTimeout(1000);

// });

test('Rating', async({page})=>{

    await page.goto('https://www.amazon.in/');
    await page.locator('[id="twotabsearchtextbox"]').fill('iPhone 18 Pro');
    await page.locator('[id="nav-search-submit-button"]').click();
    await page.waitForLoadState();
    const ProductRating = page.locator('//h2[contains(@aria-label,"iPhone 18 Pro") and not(contains(@aria-label,"iPhone 18 Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[contains(@class,"a-size-small")]');
    const ratingText = await ProductRating.allInnerTexts();
    console.log("ratingText",ratingText);

    const rating = ratingText.map(number=>Number(number));
    console.log("rating",rating);

    const maxRating = Math.max(...rating);
    console.log('The Max Rating for the Product :' + maxRating);

    await page.locator(`//h2[contains(@aria-label,"iPhone 18 Pro") and not(contains(@aria-label,"iPhone 18 Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[contains(@class,"a-size-small") and contains(.,'${maxRating}')]/ancestor::div[@class="a-section a-spacing-small a-spacing-top-small"]//input[@class="a-button-input"]`).first().click();
    console.log('Added to Cart');

   })

