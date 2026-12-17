"use client";

import { useEffect, useState } from "react";
import { navigation, profile, type SectionId } from "@/content/profile";

export default function SiteNav() {
  const [active, setActive] = useState<SectionId>("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const item of navigation) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 text-white backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a href="#home" className="flex items-center gap-3 font-semibold">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-xl bg-grape text-sm font-bold tracking-wide"
          >
            {profile.initials}
          </span>
          <span className="hidden sm:block">
            {profile.name}
            <span className="block text-xs font-normal text-white/70">
              {profile.role}
            </span>
          </span>
        </a>

        <button
          type="button"
          className="rounded-lg border border-white/25 px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={`rounded-full px-3 py-2 text-sm transition-colors hover:bg-white/10 ${
                  active === item.id ? "bg-white/15 font-semibold text-mint" : "text-white/85"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="ml-2 rounded-full bg-grape px-4 py-2 text-sm font-semibold transition-colors hover:bg-grape-light hover:text-ink"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </nav>

      {open && (
        <ul id="mobile-menu" className="space-y-1 px-4 pb-4 md:hidden">
          {navigation.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-white/90 hover:bg-white/10"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg bg-grape px-3 py-2 font-semibold"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
