import Link from "next/link";

import { siteConfig } from "@/lib/content";

import Container from "./Container";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          aria-label={`${siteConfig.name}, página inicial`}
          className="font-display text-lg font-extrabold"
        >
          <span className="text-gradient">LF</span>
          <span className="hidden sm:inline"> Luis Felipe</span>
        </Link>

        <NavLinks items={siteConfig.nav} />
        <MobileMenu items={siteConfig.nav} />
      </Container>
    </header>
  );
}