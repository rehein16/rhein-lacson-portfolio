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
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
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
