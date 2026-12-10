import { copyrightYear, siteConfig, socialLinks } from "@/lib/content";

import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {copyrightYear} {siteConfig.name}
        </p>

        {socialLinks.length > 0 && (
          <ul className="flex gap-5">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  {link.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </footer>
  );
}