import {test} from '@playwright/test'

//uploading single files

test('uploadfile',async({page})=>{
    await page.goto('https://demoqa.com/upload-download');
    await page.locator('#uploadFile').setInputFiles('./screenshot/json.png');
    await page.locator('[role="button"]').click();
    await page.waitForTimeout(4000)
})

// Uploading Multiplefiles

test('uploadMultiplefile',async({page})=>{
  await page.goto('https://www.file.io/');
  await page.locator('#select-files-input').setInputFiles(['./screenshot/json.png',
    'C:\\Users\\Sujith S\\OneDrive\\Pictures\\Screenshots\\Screenshot 2026-12-14 143202.png','./screenshot/swag.png'])
  await page.waitForTimeout(9000)
})

//download Method

test('downloads',async({page})=>{
  await page.goto('https://demoqa.com/upload-download');
  const[downloadfile]=await Promise.all([page.waitForEvent('download'),
    page.getByRole('button',{name:'Download'}).click()]) ;

  const filename= await downloadfile.suggestedFilename();
  await downloadfile.saveAs('./download/image.jpeg')
   await page.waitForTimeout(4000)
})