"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/navigation";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

const linkCls =
  "inline-flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium text-fg/85 transition-colors hover:text-primary aria-[current=page]:text-primary";

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {items.map((item) =>
          item.children ? (
            <Dropdown key={item.href} item={item} active={isActive(pathname, item.href)} pathname={pathname} />
          ) : (
            <li key={item.href}>
              <Link
                href={item.href}
                className={linkCls}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

/**
 * Parent item is a real link. A separate button toggles the submenu for
 * keyboard and touch users; hover opens it for mouse users.
 */
function Dropdown({ item, active, pathname }: { item: NavItem; active: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  // Set when hover opened the menu, so the click that usually follows a hover
  // keeps it open instead of toggling it shut.
  const openedByHover = useRef(false);
  const menuId = `menu-${item.href.replace(/\W/g, "")}`;

  // Close whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative flex items-center"
      onMouseEnter={() => {
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onMouseLeave={() => {
        openedByHover.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        className={`${linkCls} pe-1`}
        aria-current={pathname === item.href ? "page" : undefined}
        data-active={active || undefined}
      >
        <span className={active ? "text-primary" : undefined}>{item.label}</span>
      </Link>
      <button
        type="button"
        className="inline-flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:text-primary"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${item.label} submenu`}
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          setOpen((o) => !o);
        }}
      >
        <ChevronDown
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div id={menuId} hidden={!open} className="absolute start-0 top-full z-50 w-[22rem] pt-2">
        <ul className="rounded-2xl border border-border bg-surface p-2 shadow-[0_18px_48px_-16px_rgb(0_0_0/0.25)]">
          {item.children!.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                aria-current={pathname === child.href ? "page" : undefined}
                className="block rounded-xl px-4 py-3 transition-colors hover:bg-surface-alt aria-[current=page]:bg-primary-soft"
              >
                <span className="block font-semibold text-fg">{child.label}</span>
                <span className="block text-sm text-muted">{child.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
