import {test} from '@playwright/test'

test('title', async({page}) => {
  await page.goto('https://www.amazon.in/');
  await page.waitForTimeout(3000);
  await page.screenshot({path : 'screenshot/amazon.png'});
  await page.goto('https://www.flipkart.com/');
  await page.waitForTimeout(3000);
  await page.screenshot({path :'screenshot/flipkart.png'});
  await page.goBack();
  await page.goForward();
  await page.reload();
})

test('red bus', async({page}) => {
  await page.goto('https://in.bookmyshow.com/');s
  const URL = await page.url();
  console.log(URL);

  const title = await page.title();
  console.log(title);
})