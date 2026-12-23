import { test, expect } from "@playwright/test";
import { routes, languages, href } from "../../src/lib/routes";
test("all localized routes render", async ({ page }) => {
  for (const lang of languages) for (const route of routes) {
    const response = await page.goto(href(lang,route));
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
  }
});
test("language and mobile navigation", async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/en");
  await page.getByRole("button",{name:"हिन्दी"}).click();
  await expect(page).toHaveURL(/\/hi$/);
  await page.getByRole("button",{name:"मेन्यू"}).click();
  await page.locator("#mobile-nav").getByRole("link",{name:"सेवाएँ",exact:true}).click();
  await expect(page).toHaveURL(/\/hi\/services$/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/hi$/);
});
test("booking validation and FAQ", async ({ page }) => {
  await page.goto("/en/book-assistance");
  if (process.env.NEXT_PUBLIC_FORM_FIELDS) {
    await page.getByRole("button",{name:"Continue to Google Forms"}).click();
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(page.locator("#field-requester")).toBeFocused();
  } else {
    await expect(page.locator(".contact-quick a").last()).toHaveAttribute("href", /docs\.google\.com\/forms/);
  }
  await page.goto("/en/faq");
  await page.getByText("What is We4U?",{exact:true}).click();
  await expect(page.getByText("We4U connects seniors", {exact:false})).toBeVisible();
});
test("responsive widths and missing page", async ({ page }) => {
  for (const width of [320,360,375,390,414,768,1024,1280,1440,1920]) {
    await page.setViewportSize({width,height:900});
    await page.goto("/mr");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  const response = await page.goto("/en/missing");
  expect(response?.status()).toBe(404);
});
