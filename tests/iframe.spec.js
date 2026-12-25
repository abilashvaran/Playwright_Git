import {test} from '@playwright/test';

// test('iframe', async ({page}) => {
  
//   await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');

//   const frame1 = page.frameLocator('(//iframe)[1]').locator("//a[@href='https://www.tutorialspoint.com']").click();

//   const frame2= page.frameLocator('(//iframe)[2]').locator("//a[@href='https://www.tutorialspoint.com']").click();
  
//   await page.waitForTimeout(3000);

// })

// test('iframe', async ({ page }) => {
//   await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');

//   const frame1 = page.frameLocator("//h2[text()='Iframe 1']/following-sibling::iframe");
//   await frame1.locator("//a[@href='https://www.tutorialspoint.com']").click();

//   const frame2 = page.frameLocator("//h2[text()='Iframe 2']/following-sibling::iframe");
//   await frame2.locator("//a[@href='https://www.tutorialspoint.com']").click();

//   await page.waitForTimeout(3000);
// });


test('iframe', async ({ page }) => {

    await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');

    const frame1 = page.frameLocator("//h2[text()='Iframe 2']/preceding-sibling::iframe");
    await frame1.locator("//a[@href='https://www.tutorialspoint.com']").click();

    const frame2 = page.frameLocator("//h2[text()='Iframe 2']/following-sibling::iframe");
    await frame2.locator("//a[@href='https://www.tutorialspoint.com']").click();

    await page.waitForTimeout(3000);

});
