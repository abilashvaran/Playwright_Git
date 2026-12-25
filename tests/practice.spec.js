// all funcationality in website

import {test} from '@playwright/test'

test ('practice', async({page}) => {
    await page.goto('https://in.bookmyshow.com/');
    await page.waitForTimeout(2500);
    await page.screenshot({path : 'screenshot/bms.png'});
})