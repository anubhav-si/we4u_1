import { describe, it, expect } from "vitest";
import { languages, routes, href, parseRoute } from "../src/lib/routes";
import { dictionary } from "../src/i18n";
describe("localized routes", () => {
  it("round trips every route", () => {
    for (const lang of languages) for (const route of routes)
      expect(parseRoute(href(lang,route).split("/").filter(Boolean))).toEqual({lang,route});
  });
  it("rejects unknown routes", () => expect(parseRoute(["hi","missing"])).toBeNull());
  it("has matching translation keys", () => {
    const keys = Object.keys(dictionary.en).sort();
    for (const lang of languages) {
      expect(Object.keys(dictionary[lang]).sort()).toEqual(keys);
      for (const key of keys) expect(dictionary[lang][key].trim()).not.toBe("");
    }
  });
});
