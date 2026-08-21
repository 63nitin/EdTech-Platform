import Link from "next/link";

import {
  APP_DESCRIPTION,
  APP_NAME,
  FOOTER_LINKS,
} from "@/lib/constants";

import { Logo } from "@/components/shared/logo";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />

            <p className="max-w-xs text-sm text-muted-foreground">
              {APP_DESCRIPTION}
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Discover
            </h3>

            <ul className="space-y-3">
              {FOOTER_LINKS.discover.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Company
            </h3>

            <ul className="space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              For Institutes
            </h3>

            <p className="text-sm text-muted-foreground">
              Join EduStay and help students discover your institute.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}