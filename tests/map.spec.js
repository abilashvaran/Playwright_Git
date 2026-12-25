// import {test} from "@playwright/test"

// test('min value myntra products', async({page})=>{
//     await page.goto('https://www.myntra.com/boy-tshirts');

//     let price_count;
//     const productsPrice = page.locator('//span[@class="product-discountedPrice"]')
//     price_count =await productsPrice.count()
//     console.log("Product Count:",price_count)

//     let stringPrice =await productsPrice.allInnerTexts();

//     const result = stringPrice.map((stringPrice) => Number(stringPrice.replace('Rs. ', '')));
//     console.log(result)
//     const min_value = Math.min(...result)
//     console.log('Minimum value is:', min_value)

//     //const prodName = page.locator('//span[@class="product-discountedPrice"]/ancestor::div/h3[@class="product-brand"]')

//     const prodName = page.locator('//span[@class="product-discountedPrice" and contains(.,'+ min_value +') ]/ancestor::div/h3[@class="product-brand"]')
//     const minProd= await prodName.textContent()
//     console.log("Minimum value's Product Name is:",minProd);

// })

//Task 4 - Min prices and products of all 50 products
import { test } from "@playwright/test"

test('min value myntra product', async ({ page }) => {
    await page.goto('https://www.myntra.com/boy-tshirts');

    const productPrice = page.locator('//li[@class="product-base"]/descendant::div[@class="product-productMetaInfo"]/descendant::div[@class="product-price"]/span[not(@class) and text()] |  //span[contains(@class,"product-discountedPrice")]')
    const price_count = await productPrice.count()
    console.log("Product Count:", price_count)

    let stringPrice = await productPrice.allInnerTexts();

    const result = stringPrice.map((stringPrice) => Number(stringPrice.replace('Rs. ', '')));
    console.log(result)
    const min_value = Math.min(...result)
    console.log('Minimum value is:', min_value)


    //const prodName = page.locator(`//li[@class="product-base"]//span[@class="product-discountedPrice" and contains(.,'${min_value}')]/ancestor::div[@class="product-productMetaInfo"]/child::h3[@class="product-brand"] | //div[@class="product-price"]/span[not(*[@class]) and contains(.,'${min_value}')]/ancestor::div[@class="product-productMetaInfo"]/child::h3[@class="product-brand"]`)
    const prodName = await page.locator(`//div[@class="product-price"]/span[not(@class) and normalize-space()='Rs. ${min_value}'] /ancestor::div[@class="product-productMetaInfo"]/child::h3[@class="product-brand"] | //li[@class="product-base"]//span[@class="product-discountedPrice" and normalize-space()='Rs. ${min_value}']/ancestor::div[@class="product-productMetaInfo"]/child::h3[@class="product-brand"]`).textContent();
    //const minProd = await prodName.allInnerTexts()
    console.log("Minimum value's Product Name is:", prodName);
})

