import {test} from '@playwright/test'

test('demo', async({page}) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.locator('//input[@placeholder="First Name"]').type('Abilashvaran');
  await page.getByPlaceholder('Last Name').type('Subramanian');                         //inbuilt
  //await page.locator('//input[@placeholder="Last Name"]').type('Subramanian');
  //await page.locator('//input[@placeholder="name@example.com"]').type('subramanianabilas@gmail.com');
  await page.getByPlaceholder('name@example.com').type('subramanianabilash@gmail.com'); //inbuilt 
  await page.locator('//input[@id="gender-radio-1"]').click();
  await page.locator('//input[@placeholder="Mobile Number"]').type('9597424987');
  await page.locator('//textarea[@placeholder="Current Address"]').type('Pallikaranai, Chennai');
  await page.getByRole('button',{name:"submit"}).click();                               //inbuilt
  await page.waitForTimeout(3000);

}) 