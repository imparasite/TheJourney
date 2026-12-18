"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { goalRace, links, nav, profile } from "@/data/content";
import { asset } from "@/lib/asset";
import { EASE_OUT } from "@/lib/motion";

type NavId = (typeof nav)[number]["id"];
const NAV_IDS = nav.map((n) => n.id) as readonly NavId[];

/**
 * Tracks which section crosses a thin line ~40% down the viewport.
 * Elements opt in with data-nav="<id>"; several elements may share an id
 * (the Work route anchor and the Work cards both count as "work").
 */
function useActiveSection(): NavId | null {
  const [active, setActive] = useState<NavId | null>(null);

  useEffect(() => {
    const visible = new Map<Element, NavId>();
    const update = () => {
      let best: NavId | null = null;
      for (const id of visible.values()) {
        if (best === null || NAV_IDS.indexOf(id) > NAV_IDS.indexOf(best)) best = id;
      }
      setActive(best);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.nav as NavId | undefined;
          if (!id) continue;
          if (entry.isIntersecting) visible.set(entry.target, id);
          else visible.delete(entry.target);
        }
        update();
      },
      { rootMargin: "-40% 0px -59% 0px", threshold: 0 },
    );

    const observeAll = () => document.querySelectorAll("[data-nav]").forEach((el) => observer.observe(el));
    observeAll();
    // Lazily mounted sections may add anchors later.
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, []);

  return active;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus into the menu.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open, close]);

  // Close the menu if the screen grows past the mobile breakpoint.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled && !open
          ? "bg-paper/70 shadow-[0_8px_30px_-18px_rgb(51_40_31/0.45)] backdrop-blur-md backdrop-saturate-150"
          : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between md:h-20">
        <div className="relative z-[60] flex items-center gap-3 md:gap-5">
          <a
            href="#top"
            className="font-script text-4xl leading-none text-ink md:text-[2.6rem]"
            aria-label={`${profile.name}, back to top`}
            onClick={() => open && setOpen(false)}
          >
            {profile.name}
          </a>
          {/* Highlighted link to the Goal Race page */}
          <Link
            href="/goal-race/"
            onClick={() => open && setOpen(false)}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper shadow-[0_6px_20px_-8px_rgb(51_40_31/0.7)] transition-transform hover:-translate-y-0.5 md:px-4 md:py-2 md:text-sm"
          >
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="motion-loop absolute inline-flex h-full w-full animate-ping rounded-full bg-ochre opacity-75" />
              <span className="relative inline-flex h-2 w-2 rotate-45 bg-ochre" />
            </span>
            {goalRace.navLabel}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${
                    isActive ? "text-terracotta-deep" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-terracotta-deep"
                      transition={{ duration: 0.4, ease: EASE_OUT }}
                    />
                  )}
                </a>
              </li>
            );
          })}
          <li className="ml-3">
            <a
              href={asset(links.resume)}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-ink/80 px-4 py-2 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Résumé
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="relative z-[60] -mr-2 flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-[2px] w-6 rounded bg-ink transition-transform duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-[2px] w-6 rounded bg-ink transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-[2px] w-6 rounded bg-ink transition-transform duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[55] flex flex-col bg-paper md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 2.25rem) 2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.25rem) 2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.25rem) 2rem)" }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <div className="paper-grain pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply" aria-hidden="true" />
            <motion.ul
              className="shell relative mt-28 flex flex-col gap-2"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            >
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } } }}
                >
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`flex items-baseline gap-4 py-2 font-serif text-5xl ${
                      active === item.id ? "text-terracotta-deep" : "text-ink"
                    }`}
                  >
                    <span className="font-hand text-xl text-ink-soft">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } } }}
                className="mt-6"
              >
                <a
                  href={asset(links.resume)}
                  target="_blank"
                  rel="noopener"
                  onClick={() => setOpen(false)}
                  className="inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-paper"
                >
                  Résumé
                </a>
              </motion.li>
            </motion.ul>
            <p className="shell relative mt-auto pb-10 font-hand text-2xl text-ink-soft">{profile.role}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
