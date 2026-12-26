import {test} from '@playwright/test'

test('popup', async ({page}) => {
    await page.goto("https://demoqa.com/alerts");

    page.on('dialog', async dialog => {
        await page.waitForTimeout(3000);
        await dialog.accept();

        const msg = await dialog.message();
        console.log("Alert message:", msg);

        const type = await dialog.type();
        console.log("Alert types:", type);
    })

        await page.locator('#alertButton').click(); 
        // await page.waitForTimeout(3000);
})

test('confirm alert', async ({page}) => {
    await page.goto("https://demoqa.com/alerts");
    page.on('dialog', async dialog => {
        const type = await dialog.type();
        console.log("Alert type:", type);

        await dialog.accept();
    })
    await page.locator('[id="confirmButton"]').click();
    await page.waitForTimeout(3000);
    

})

test('prompt alert', async ({page}) => {
    await page.goto("https://demoqa.com/alerts");
    page.on('dialog', async dialog => {
        const type = await dialog.type();
        console.log("Alert type:", type);  
        await dialog.accept("Accept this");
    })
    await page.locator('[id="promtButton"]').click();
    //await page.waitForTimeout(3000);
})

test('general', async ({page}) => {
  await page.goto('https://www.makemytrip.com/');

  try
  {
    await page.locator("[class='commonModal__close']").click();
  }
  catch
  {
    console.log('Popup is not displayed');
  }
  await page.waitForTimeout(3000);

}) 
