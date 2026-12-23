import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { languages, routes, parseRoute, href } from "@/lib/routes";
import { business } from "@/lib/config";
import { dictionary } from "@/i18n";
import { SitePage } from "@/components/site";
type Props = { params: Promise<{ segments?: string[] }> };
export function generateStaticParams() {
  return [{ segments: [] }, ...routes.filter(r => r !== "home").map(r => ({ segments: [r] })),
    ...languages.flatMap(l => routes.map(r => ({ segments: r === "home" ? [l] : [l, r] })))];
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const parsed = parseRoute((await params).segments);
  if (!parsed) return {};
  const { lang, route } = parsed;
  const d = dictionary[lang];
  const title = d["page." + route] + " | " + business.name;
  const path = href(lang, route);
  const url = business.siteUrl ? business.siteUrl + path : undefined;
  return { title, description: d["meta." + route] || d.intro,
    ...(url ? { alternates: { canonical: url, languages: Object.fromEntries(languages.map(l => [l, business.siteUrl + href(l, route)])) } } : {}),
    openGraph: { title, description: d["meta." + route] || d.intro, ...(url ? { url } : {}), siteName: business.name, type: "website" },
    twitter: { card: "summary", title, description: d["meta." + route] || d.intro } };
}
export default async function Page({ params }: Props) {
  const parsed = parseRoute((await params).segments);
  if (!parsed) notFound();
  return <SitePage {...parsed} />;
}
