"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ICONS } from "@/components/icons";
import { PROJECTS } from "@/data/projects";
import { STACK_COUNT } from "@/data/stack";

type Theme = "dark" | "light";
type Item = {
  href: string;
  label: string;
  short?: string; // shorter label for the phone bar
  icon: ReactNode;
  count?: number;
};

const SERVICES: Item = { href: "/services", label: "Services", icon: ICONS.services };
const PROJECTS_LINK: Item = {
  href: "/projects",
  label: "Projects",
  icon: ICONS.projects,
  count: PROJECTS.length,
};
const STACK_LINK: Item = {
  href: "/stack",
  label: "Stack",
  icon: ICONS.stack,
  count: STACK_COUNT,
};
const ABOUT: Item = {
  href: "/about",
  label: "More about me",
  short: "About",
  icon: ICONS.about,
};
const EXPERIENCE: Item = {
  href: "/experience",
  label: "Experience & credentials",
  short: "Experience",
  icon: ICONS.experience,
};

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "Explore",
    items: [
      { href: "/", label: "Home", icon: ICONS.home },
      { href: "/blog", label: "Blog", icon: ICONS.blog },
    ],
  },
  { title: "Work with me", items: [SERVICES] },
  { title: "Portfolio", items: [PROJECTS_LINK, STACK_LINK, ABOUT, EXPERIENCE] },
];

/** Phones and tablets: every main page is one tap away, so there is no menu to open. */
const TABS: Item[] = [SERVICES, PROJECTS_LINK, STACK_LINK, EXPERIENCE, ABOUT];

const EMAIL = "rfmlacson.16@gmail.com";

const SOCIALS = [
  { href: "https://github.com/rehein16", label: "GitHub", icon: ICONS.github },
  {
    href: "https://www.linkedin.com/in/rheinel-fred-lacson-500388440/",
    label: "LinkedIn",
    icon: ICONS.linkedin,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const current = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const currentProps = (href: string) =>
    href === current ? { "aria-current": "page" as const } : {};

  const [theme, setTheme] = useState<Theme>("dark");
  const [rail, setRail] = useState(false);

  /* layout.tsx already applied the saved choices to <html>; copy them into state */
  useEffect(() => {
    const root = document.documentElement;
    setTheme(root.dataset.theme === "light" ? "light" : "dark");
    setRail(root.dataset.side === "rail");
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  const toggleRail = () => {
    const next = !rail;
    document.documentElement.dataset.side = next ? "rail" : "full";
    localStorage.setItem("side", next ? "rail" : "full");
    setRail(next);
  };

  /* an email link does nothing on computers without an email app, so copy the address */
  const [note, setNote] = useState("");
  const noteTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(noteTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setNote(`Email copied: ${EMAIL}`);
    } catch {
      setNote(`My email: ${EMAIL}`);
    }
    clearTimeout(noteTimer.current);
    noteTimer.current = setTimeout(() => setNote(""), 4000);
  };

  const themeButton = (
    <button
      type="button"
      className="side-icon"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title="Light / dark"
      onClick={toggleTheme}
    >
      {ICONS.theme}
    </button>
  );

  return (
    <>
      <aside className="side" aria-label="Sidebar">
        <div className="side-top">
          <Link href="/" className="side-name" aria-label="Rhein Lacson, home">
            Rhein Lacson
          </Link>
          <button
            type="button"
            className="side-collapse"
            aria-label={rail ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!rail}
            onClick={toggleRail}
          >
            {ICONS.panel}
          </button>
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          <Link
            href="/contact"
            className="side-link side-contact"
            title="Contact"
            {...currentProps("/contact")}
          >
            {ICONS.mail}
            <span className="side-label">Contact</span>
          </Link>
          {GROUPS.map((group) => (
            <div key={group.title} className="side-group">
              <p className="side-group-title">{group.title}</p>
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="side-link"
                  title={item.label}
                  {...currentProps(item.href)}
                >
                  {item.icon}
                  <span className="side-label">{item.label}</span>
                  {item.count !== undefined && (
                    <span className="side-count">
                      {String(item.count).padStart(2, "0")}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="side-foot">
          <a
            href="/assets/Resume-Rhein-Lacson.pdf"
            download="Resume-Rheinel-Lacson.pdf"
            className="side-link side-resume"
            title="Download resume"
          >
            {ICONS.download}
            <span className="side-label">Download resume</span>
            <span className="side-count">PDF</span>
          </a>
          <div className="side-status">
            <span className="badge-dot" aria-hidden="true" />
            <p className="side-label">
              <b>Available for Work</b>
              <span>Pampanga, PH</span>
            </p>
          </div>
          <div className="side-icons">
            <span className="side-zone">GMT+8</span>
            {themeButton}
            <button
              type="button"
              className="side-icon"
              aria-label="Copy my email address"
              title="Copy my email address"
              onClick={copyEmail}
            >
              {ICONS.mail}
            </button>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="side-icon"
                aria-label={s.label}
                title={s.label}
                target="_blank"
                rel="noopener"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </aside>
      <p className="copy-note" role="status">
        {note}
      </p>

      <header className="phone-top">
        <Link href="/" className="side-name" aria-label="Rhein Lacson, home">
          Rhein Lacson
        </Link>
        {themeButton}
        <Link href="/contact" className="phone-contact" {...currentProps("/contact")}>
          Contact
        </Link>
      </header>
      <nav className="phone-tabs" aria-label="Main navigation">
        {TABS.map((item) => (
          <Link key={item.href} href={item.href} {...currentProps(item.href)}>
            {item.icon}
            <span>{item.short ?? item.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
