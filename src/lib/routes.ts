export const languages = ["en", "hi", "mr"] as const;
export type Language = typeof languages[number];
export const routes = ["home", "about", "services", "book-assistance", "how-it-works", "service-areas", "contact", "faq", "privacy-policy", "terms-and-conditions", "cancellation-policy"] as const;
export type Route = typeof routes[number];
export function href(lang: Language, route: Route = "home") {
  return "/" + lang + (route === "home" ? "" : "/" + route);
}
export function parseRoute(parts: string[] = []): { lang: Language; route: Route } | null {
  const rest = [...parts];
  const lang = languages.includes(rest[0] as Language) ? rest.shift() as Language : "en";
  const route = rest.length === 0 ? "home" : rest.length === 1 ? rest[0] : "";
  return routes.includes(route as Route) ? { lang, route: route as Route } : null;
}
