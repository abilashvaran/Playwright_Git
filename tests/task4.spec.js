
import { test, expect } from "@playwright/test";

test('Min value Myntra product', async ({ page }) => {

    await page.goto('https://www.myntra.com/boy-tshirts');

    async function MinimumPrice()           // Function to find minimum price and product
    {
        const productPrice = page.locator('//li[@class="product-base"]/descendant::div[@class="product-productMetaInfo"]/descendant::div[@class="product-price"]/span[not(@class) and text()] | //span[contains(@class,"product-discountedPrice")]');
        const priceCount = await productPrice.count();
        console.log("Product Count:", priceCount);
        const stringPrice = await productPrice.allInnerTexts();
        const prices =  stringPrice.map(price => Number(price.replace('Rs. ', '')))
        console.log("List of Prices: ",prices);

        //to find min price
        const minPrice = Math.min(...prices);
        console.log("Minimum price is:", minPrice);
        const productName = await getProductName(minPrice);       //Function call - min price's product name
        console.log("Minimum price's Product name:",productName);
    }

    async function getProductName(minPrice)    // Function to get product name
    {    
        const productName = page.locator(`//div[@class="product-price"]/span[not(@class) and normalize-space()='Rs. ${minPrice}']/ancestor::div[@class="product-productMetaInfo"]/child::h3[@class="product-brand"] | //li[@class="product-base"]//span[@class="product-discountedPrice" and normalize-space()='Rs. ${minPrice}']/ancestor::div[@class="product-productMetaInfo"]/child::h3[@class="product-brand"]`);
        const brandName = await productName.first().textContent();
        return brandName;
    }
    await MinimumPrice();          
});
