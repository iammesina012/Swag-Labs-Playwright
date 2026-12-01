import { test, expect } from "@playwright/test";

// runs automatically BEFORE EACH test
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory/);
});

// Add and Remove items from Cart

// Change the button to Remove and show 1 on the cart icon when adding one item
test("should add one item to the cart", async ({ page }) => {
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.getByRole("button", { name: "Remove" })).toBeVisible();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText("1");
});

// Show 2 on the cart icon when adding two items
test("should add two items to the cart", async ({ page }) => {
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText("2");
});

// Change the button back to Add to cart and lower the number when removing an item
test("should remove an item from the cart", async ({ page }) => {
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.getByRole("button", { name: "Remove" })).toHaveCount(2);
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText("2");
  await page.getByRole("button", { name: "Remove" }).first().click();
  await expect(page.getByRole("button", { name: "Add to cart" })).toHaveCount(5);
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText("1");
});

// Remove the number from the cart icon when removing the only item
test("should hide the cart number when the cart is empty", async ({ page }) => {
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.getByRole("button", { name: "Remove" }).click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toBeHidden();
});

// Sorting

// Sort the items by name from A to Z
test("should sort items by name A to Z", async ({ page }) => {
  await page.getByRole("combobox", { name: "Sort products" }).selectOption("az");

  const productNames = await page.locator(".inventory_item_name").allTextContents();

  const sortedNames = [...productNames].sort((a, b) => a.localeCompare(b));

  expect(productNames).toEqual(sortedNames);
});
// Sort the items by name from Z to A
test("should sort items by name Z to A", async ({ page }) => {
  await page.getByRole("combobox", { name: "Sort products" }).selectOption("za");

  const productNames = await page.locator(".inventory_item_name").allTextContents();

  const sortedNames = [...productNames].sort((a, b) => b.localeCompare(a));

  expect(productNames).toEqual(sortedNames);
});
// Sort the items by price from low to high
test("should sort items by price low to high", async ({ page }) => {
  await page.getByRole("combobox", { name: "Sort products" }).selectOption("lohi");

  const productPrices = await page.locator(".inventory_item_price").allTextContents();

  const sortedPrices = [...productPrices]
    .map((price) => Number(price.replace("$", "")))
    .sort((a, b) => a - b);

  const actualPrices = productPrices.map((price) => Number(price.replace("$", "")));

  expect(actualPrices).toEqual(sortedPrices);
});
// Sort the items by price from high to low
test("should sort items by price high to low", async ({ page }) => {
  await page.getByRole("combobox", { name: "Sort products" }).selectOption("hilo");

  const productPrices = await page.locator(".inventory_item_price").allTextContents();

  const sortedPrices = [...productPrices]
    .map((price) => Number(price.replace("$", "")))
    .sort((a, b) => b - a);

  const actualPrices = productPrices.map((price) => Number(price.replace("$", "")));

  expect(actualPrices).toEqual(sortedPrices);
});

// Product Details

// Open the details page of the item that was clicked
test("should open the product details page", async ({ page }) => {});

// Go back to the products page when clicking the Back to products button
test("should go back to the products page from the details page", async ({ page }) => {});

// Cart Link

// Open the cart page when clicking the cart icon
test("should open the cart page", async ({ page }) => {});

// Burger Menu

// Show the menu links when opening the burger menu
test("should show the menu links", async ({ page }) => {});

// Go to the products page when clicking All Items
test("should go to the products page when clicking All Items", async ({ page }) => {});

// Empty the cart when clicking Reset App State
test("should empty the cart when clicking Reset App State", async ({ page }) => {});

// Footer links

// Show the X, Facebook, and LinkedIn links in the footer with the correct addresses
test("should show the social media links in the footer", async ({ page }) => {});
