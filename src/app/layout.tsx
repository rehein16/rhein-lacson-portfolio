import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "@/styles/life.css";
import "@/styles/sidebar.css";
import BackToTop from "@/components/BackToTop";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import GrainBackground from "@/components/GrainBackground";

export const metadata: Metadata = {
  metadataBase: new URL("https://rheinlacson.netlify.app"),
  icons: { icon: "/assets/images/rl-logo-transparent.png" },
};

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=JetBrains+Mono:wght@300;400;500&display=swap";

/* Runs before first paint so the saved theme and sidebar size never flash. */
const THEME_INIT = `try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'dark');document.documentElement.setAttribute('data-side',localStorage.getItem('side')||'full')}catch(e){}`;

/* Netlify adds a comment and a line break to <head>. React does not expect them, so it
   rebuilds the whole page and loses the saved theme. Take them out before React starts. */
const HEAD_CLEAN = `[].slice.call(document.head.childNodes).forEach(function(n){if((n.nodeType===3&&!n.data.trim())||(n.nodeType===8&&n.data.indexOf('Netlify')>-1))n.remove()});`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={FONTS_URL} />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT + HEAD_CLEAN }} />
      </head>
      <body>
        <GrainBackground />
        <BackToTop />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Sidebar />
        <div id="page">{children}</div>
        <PageTransition />
      </body>
    </html>
  );
}
