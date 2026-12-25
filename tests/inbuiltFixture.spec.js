import {test} from '@playwright/test'

test('fixture', async({browser}) => {              //browser - fixture

    const context1 = await browser.newContext({    // for creating content in browser
        recordVideo : {
            dir :'screenrecord/'                   //for screenrecording
        }
    });  
    const page1 = await context1.newPage();        // for creating new page in the context1
    await page1.goto("https://in.bookmyshow.com/");
    const page2 = await context1.newPage();
    await page2.goto("https://www.myntra.com/");
    const page3 = await context1.newPage();
    await page3.goto("https://www.amazon.in/");
    await page3.waitForTimeout(2000);
    await page1.bringToFront();
    await page1.waitForTimeout(3000);

    const context2 = await browser.newContext({
        recordVideo:{
            dir : 'scrrc/'
        }
    });
    const page4 = await context2.newPage();
    await page4.goto("https://www.saucedemo.com/");
    await page4.waitForTimeout(2000);


})