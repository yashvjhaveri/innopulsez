"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/content";
import { Wordmark } from "./PulseMark";

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // The bar picks up a background once it leaves the dark scene.
  useEffect(() => {
    const scene = document.querySelector("[data-scene]");
    if (!scene) {
      // Pages without a scene can keep the solid bar from the start.
      const frame = requestAnimationFrame(() => setSolid(true));
      return () => cancelAnimationFrame(frame);
    }
    const watch = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
      rootMargin: "0px 0px -92% 0px",
    });
    watch.observe(scene);
    return () => watch.disconnect();
  }, [path]);

  const here = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPress = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header" data-solid={solid || open}>
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="Innopulsez home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link" aria-current={here(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn btn-small hidden sm:inline-flex">
            Start a project
          </Link>
          <button
            ref={toggle}
            type="button"
            className="menu-toggle lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="shell pb-8 lg:hidden">
        <ul className="grid gap-1 pt-2">
          {[...navLinks, { href: "/contact", label: "Contact" }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="menu-link" aria-current={here(l.href)} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
