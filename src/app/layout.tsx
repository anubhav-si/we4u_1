import type { Metadata } from "next";
import "./globals.css";
import { business } from "@/lib/config";
export const metadata: Metadata = { applicationName: business.name };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
