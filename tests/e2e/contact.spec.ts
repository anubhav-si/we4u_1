import { expect, test } from "@playwright/test";
import { business } from "../../src/lib/config";

test("contact methods and footer use the official destinations", async ({ page, context }) => {
  await context.route("https://wa.me/**", route => route.fulfill({ body: "WhatsApp destination" }));
  await context.route("https://docs.google.com/**", route => route.fulfill({ body: "Google Form destination" }));
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/en/contact");
  const whatsapp = page.locator(".contact-whatsapp");
  const phone = page.locator(".contact-phone");
  const form = page.locator(".contact-form");
  await expect(page.locator(".contact-card")).toHaveCount(3);
  await expect(whatsapp).toHaveAttribute("href", business.whatsappUrl);
  await expect(phone).toHaveAttribute("href", business.phoneUrl);
  await expect(phone).toContainText(business.phone);
  await phone.evaluate(element => {
    element.addEventListener("click", event => {
      event.preventDefault();
      element.setAttribute("data-clicked", "true");
    }, { once: true });
  });
  await phone.click();
  await expect(phone).toHaveAttribute("data-clicked", "true");
  await expect(form).toHaveAttribute("href", business.formUrl);
  for (const [link, url] of [[whatsapp, business.whatsappUrl], [form, business.formUrl]] as const) {
    const [popup] = await Promise.all([page.waitForEvent("popup"), link.click()]);
    await expect(popup).toHaveURL(url);
    await popup.close();
  }
  await expect(page.locator("footer a").filter({ hasText: business.email })).toHaveAttribute("href", business.emailUrl);
  await expect(page.locator("footer a").filter({ hasText: business.phone })).toHaveAttribute("href", business.phoneUrl);
  await expect(page.locator("footer a").filter({ hasText: business.whatsapp })).toHaveAttribute("href", business.whatsappUrl);
  await expect(page.locator("footer a[href='/en/contact']")).toBeVisible();
  expect(errors).toEqual([]);
});

test("contact layout fits desktop, tablet and mobile", async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en/contact");
    await expect(page.locator(".contact-card")).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    for (const card of await page.locator(".contact-card").all()) {
      await expect(card).toBeVisible();
      const box = await card.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
    }
  }
});

test("booking offers the same contact destinations", async ({ page }) => {
  await page.goto("/en/book-assistance");
  const links = page.locator(".contact-quick a");
  await expect(links).toHaveCount(3);
  await expect(links.nth(0)).toHaveAttribute("href", business.whatsappUrl);
  await expect(links.nth(1)).toHaveAttribute("href", business.phoneUrl);
  await expect(links.nth(2)).toHaveAttribute("href", business.formUrl);
});
