import Link from "next/link";
export default function NotFound() {
  return <main className="wrap section"><p className="eyebrow">we4u · 404</p><h1>Page not found</h1><p>The page you requested is unavailable.</p><Link className="button primary" href="/">Return home</Link></main>;
}
