import {test} from '@playwright/test'

test ('nested iframe', async ({ page }) => {
    await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
    // const frame1 = await page.frameLocator("#frm1");
    // await frame1.locator("#course").selectOption('Javascript');

    // const frame2 = await page.frameLocator("#frm2");
    // await frame2.locator("#firstName").type('Abilashvaran');
    // await frame2.locator("#lastName").type('Subramanian');
    // await frame2.locator("#malerb").click();
    // await frame2.locator("#englishchbx").click();
    // await frame2.locator("#email").type('abilashvaran.s@gmail.com');
    // await frame2.locator("#password").type('Abilashvaran@123');
    // await frame2.locator("#registerbtn").click();

    const frame3 = await page.frameLocator("#frm3");
    const frame3_2 = await frame3.frameLocator("#frm2");
    await frame3_2.locator("#firstName").type('Abilashvaran');
    await frame3_2.locator("#lastName").type('Subramanian');
    await frame3_2.locator("#malerb").click();
    await frame3_2.locator("#englishchbx").click();
    await frame3_2.locator("#email").type('abilashvaran.s@gmail.com');
    await frame3_2.locator("#password").type('Abilashvaran@123');
    await frame3_2.locator("#registerbtn").click();

})