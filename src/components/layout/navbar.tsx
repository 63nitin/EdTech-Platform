import Link from "next/link";

import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/constants";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";
import { LogoutButton } from "@/components/auth/logout-button";

export async function Navbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Logo />

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />

          {session?.user ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost">
                  Dashboard
                </Button>
              </Link>

              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">
                  Log in
                </Button>
              </Link>

              <Link href="/register">
                <Button>
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>

        <MobileNav />
      </div>
    </header>
  );
}