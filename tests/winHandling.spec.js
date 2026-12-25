import {test, expect} from '@playwright/test';

test ('Window Handling', async ({context, page}) => {
    await page.goto("https://www.amazon.in/");
    await page.locator('#twotabsearchtextbox').pressSequentially('iphone 18 pro', {delay: 500});
    await page.locator('#nav-search-submit-button').click();
    //await page.waitForTimeout(4000)
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link', {name: 'iPhone 18 Pro (256 GB) - Black'}).click()
    ]);
    await newPage.waitForLoadState();
    //await newPage.waitForTimeout(4000)


})