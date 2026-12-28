"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AudioLines,
  CalendarDays,
  Disc3,
  Image,
  Info,
  Mail,
  Music2,
} from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { events } from "@/data/events";
import { getUpcomingEvents, cn } from "@/lib/utils";
import { socialLinks } from "@/data/social";

const sectionIds: Record<string, string> = {
  "/about": "about-preview",
  "/music": "music-preview",
  "/live": "live-preview",
  "/media": "media-preview",
  "/contact": "contact-cta",
};

const navIcons = {
  "/about": Info,
  "/music": Music2,
  "/live": CalendarDays,
  "/media": Image,
  "/contact": Mail,
} as const;

export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [activeHref, setActiveHref] = useState(pathname);
  const lastScrollY = useRef(0);
  const scrollFrame = useRef(0);
  const hiddenRef = useRef(false);

  const hasUpcomingEvents = getUpcomingEvents(events).length > 0;
  const links = NAV_LINKS.filter((link) => !link.conditional || hasUpcomingEvents);
  const listenHref = socialLinks.spotify ?? "/music";

  const revealNav = () => {
    hiddenRef.current = false;
    setHidden(false);
  };

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      if (scrollFrame.current) return;

      scrollFrame.current = window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;
        let nextHidden: boolean | undefined;

        if (currentY <= 80 || delta < -4) nextHidden = false;
        else if (delta > 4) nextHidden = true;

        if (nextHidden !== undefined && nextHidden !== hiddenRef.current) {
          hiddenRef.current = nextHidden;
          setHidden(nextHidden);
        }

        lastScrollY.current = currentY;
        scrollFrame.current = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollFrame.current) window.cancelAnimationFrame(scrollFrame.current);
      scrollFrame.current = 0;
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const targets = Object.entries(sectionIds)
      .map(([href, id]) => ({ href, element: document.getElementById(id) }))
      .filter((target): target is { href: string; element: HTMLElement } => Boolean(target.element));
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const match = targets.find(({ element }) => element === visible.target);
        if (match) setActiveHref(match.href);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5] }
    );

    targets.forEach(({ element }) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-4"
        onMouseEnter={revealNav}
      />
      <header
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={cn(
          "fixed left-1/2 top-5 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#262626] bg-[#141414]/90 px-2 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 sm:gap-1.5 sm:px-3",
          hidden && !hovered
            ? "pointer-events-none -translate-y-24 opacity-0"
            : "translate-y-0 opacity-100"
        )}
      >
        <Link
          href="/"
          aria-label={`${SITE_NAME} home`}
          title={SITE_NAME}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-9"
        >
          <AudioLines className="size-[18px]" aria-hidden="true" />
        </Link>
        <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[#2a2a2a]" />

        <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1">
          {links.map((link) => {
            const Icon = navIcons[link.href as keyof typeof navIcons];
            const active = pathname === "/" ? activeHref === link.href : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                aria-label={link.label}
                title={link.label}
                className={cn(
                  "group relative flex size-8 items-center justify-center rounded-full transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-9",
                  active ? "text-amber-200/90" : "text-[#71717A] hover:text-white"
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="pointer-events-none absolute left-1/2 top-[calc(100%+0.65rem)] hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-[#262626] bg-[#141414] px-2.5 py-1.5 text-[10px] font-medium text-white shadow-lg sm:block sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[#2a2a2a]" />
        <a
          href={listenHref}
          target={listenHref.startsWith("http") ? "_blank" : undefined}
          rel={listenHref.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label="Listen"
          title="Listen"
          className="group relative flex size-8 shrink-0 items-center justify-center rounded-full text-[#71717A] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-9"
        >
          <Disc3 className="size-4" aria-hidden="true" />
          <span className="pointer-events-none absolute left-1/2 top-[calc(100%+0.65rem)] hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-[#262626] bg-[#141414] px-2.5 py-1.5 text-[10px] font-medium text-white shadow-lg sm:block sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
            Listen
          </span>
        </a>
      </header>
    </>
  );
}
