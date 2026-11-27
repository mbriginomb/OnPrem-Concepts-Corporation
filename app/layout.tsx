import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Onprem Concepts Corporation",
  description: "Manufacturing, logistics, and delivery from Calamba.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="wordmark" href="/" aria-label="Onprem Concepts Corporation home">
            <span className="mark" aria-hidden="true">O</span>
            <span>ONPREM <small>CONCEPTS CORPORATION</small></span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/location">Location</Link>
            <a className="nav-order" href="https://negosyonow.com/" target="_blank" rel="noreferrer">Order online <span aria-hidden="true">↗</span></a>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <Link className="footer-brand" href="/">Onprem Concepts Corporation</Link>
          <p>Manufacturing · Logistics · Delivery</p>
          <div className="footer-links"><Link href="/about">About</Link><Link href="/location">Location</Link><a href="https://negosyonow.com/" target="_blank" rel="noreferrer">Order online ↗</a></div>
          <span className="copyright">© {new Date().getFullYear()} Onprem Concepts Corporation</span>
        </footer>
      </body>
    </html>
  );
}
