"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isActive } from "@/lib/utils";
import type { NavItem } from "@/lib/types";

type NavLinksProps = {
  items: NavItem[];
};

export default function NavLinks({ items }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Principal" className="hidden md:block">
      <ul className="flex items-center gap-6 text-sm">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors hover:text-foreground ${
                  active
                    ? "text-foreground underline decoration-accent-cyan decoration-2 underline-offset-8"
                    : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}