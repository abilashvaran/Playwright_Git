import {test} from '@playwright/test'

test('select', async({page}) => {

    await page.goto('https://demoqa.com/select-menu');
    await page.locator('//select[@id="oldSelectMenu"]').selectOption("5");  
    //passing value to the dropdown, it shows its corresponding visible text
    await page.waitForTimeout(2000);
    await page.locator('//select[@id="oldSelectMenu"]').selectOption({label : 'Voilet'});
    //passing visible text as a label
    await page.waitForTimeout(2000);
    await page.locator('//select[@id="oldSelectMenu"]').selectOption({index : 3});
    //passing the index it returns the value, its not rcommended
    await page.waitForTimeout(2000);

    
    //for multiple values
    //await page.locator('').selectOption(["3","8","2"]);
    //await page.locator('').selectOption({label : 'Voilet'},{label : 'red'});

    test('general', async({page}) => {
        await page.goto('https://demoqa.com/select-menu');
        await page.locator('(//div[@class="css-1xc3v61-indicatorContainer"])[1]').click();
        await page.getByText('Group 2, option 2');
        await page.waitForTimeout(2000);
    })


})