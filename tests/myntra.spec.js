import {test} from '@playwright/test'

//Task 1 - Count of products
test('prod', async({page}) => {
    await page.goto('https://www.myntra.com/boy-tshirts');
    
    const product = await page.locator('//li[contains(@class,"product-base")]');
    const cnt = await product.count();
    console.log("Total number of product:",cnt);
    
})

//Task 2 - Min price among all products
test('min', async({page}) => {
   await page.goto('https://www.myntra.com/boy-tshirts');

   let productPrice = [];

    productPrice = await page.locator('//span[contains(@class,"product-discountedPrice")]');

    let cnt = await productPrice.count();
    let disprice;
    let price_num;
    let price_arr = [];
    for (let i=0;i<cnt;i++)
    {
        disprice = await productPrice.nth(i).textContent();
        price_num = disprice.replace('Rs. ', ''); 
        //console.log("Prices =",price_num);
        price_arr.push(parseInt(price_num));
    }
    console.log(price_arr);
    console.log("Minimun price among the product is:", Math.min(...price_arr));
})


//Task 3 - Product name of Min price among all products

test('prod', async({page}) => {
   await page.goto('https://www.myntra.com/boy-tshirts');

   let productPrice = [];
   let productName = [];
   let productBrand= [];

    productPrice = await page.locator('//span[contains(@class,"product-discountedPrice")]');
    productName = await page.locator('//h4[contains(@class,"product-product")]');
    productBrand = await page.locator('//h3[contains(@class,"product-brand")]');
    
    let cnt = await productPrice.count();
    let disprice;
    let price_num;
    let price_arr = [];
    for (let i=0;i<cnt;i++)
    {
        disprice = await productPrice.nth(i).textContent();
        price_num = disprice.replace('Rs. ', ''); 
        //console.log("Prices =",price_num);
        price_arr.push(parseInt(price_num));
    }

    let min = Math.min(...price_arr);
    let index = price_arr.indexOf(min);

    let name = await productName.nth(index).textContent();
    let brand = await productBrand.nth(index).textContent();

    console.log(price_arr);
    console.log("Minimun price among the product is:", min);
    console.log("Product of minimun price among the product is:", name);
    console.log("Brand Name of minimun price among the product is:", brand);

})


//Task 4 - Min price among all products
test('min', async({page}) => {
   await page.goto('https://www.myntra.com/boy-tshirts');

   let productPrice = [];

    productPrice = await page.locator('//li[@class="product-base"]/descendant::div[@class="product-productMetaInfo"]/descendant::div[@class="product-price"]/span[not(@class) and text()] |  //span[contains(@class,"product-discountedPrice")]');

    let cnt = await productPrice.count();
    let disprice;
    let price_num;
    let price_arr = [];
    for (let i=0;i<cnt;i++)
    {
        disprice = await productPrice.nth(i).textContent();
        price_num = disprice.replace('Rs. ', ''); 
        //console.log("Prices =",price_num);
        price_arr.push(parseInt(price_num));
    }
    console.log(price_arr);
    console.log("Minimun price among the product is:", Math.min(...price_arr));
})
