import Link from "next/link";
import {
  ShieldCheck,
  LayoutDashboard,
  Building2,
} from "lucide-react";

import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/constants";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";
import { LogoutButton } from "@/components/auth/logout-button";

export async function Navbar() {
  const session = await auth();
  const user = session?.user;
  const isAdmin = user?.role === "ADMIN";

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Logo />

        {/* Desktop Navigation Links */}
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

        {/* Desktop Action Buttons & User Controls */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />

          {user ? (
            <>
              {/* Admin Verification Shortcut */}
              {isAdmin && (
                <Link href="/admin/verification">
                  <Button
                    size="sm"
                    className="gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-medium text-xs shadow-sm"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verification
                  </Button>
                </Link>
              )}

              {/* Admin Dashboard */}
              {isAdmin && (
                <Link href="/admin">
                  <Button size="sm" variant="ghost" className="gap-1.5 text-xs">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    Admin
                  </Button>
                </Link>
              )}

              {/* Owner Panel (for Owner only, since Admin has Admin) */}
              {user.role === "OWNER" && (
                <Link href="/owner">
                  <Button size="sm" variant="ghost" className="gap-1.5 text-xs">
                    <Building2 className="h-3.5 w-3.5" />
                    Owner Panel
                  </Button>
                </Link>
              )}

              {/* Student/User Dashboard */}
              <Link href="/dashboard">
                <Button size="sm" variant="ghost" className="text-xs">
                  Dashboard
                </Button>
              </Link>

              {/* User Profile Pill with Avatar & Name */}
              <Link
                href="/dashboard/profile"
                className="flex items-center gap-2 rounded-full border bg-muted/40 hover:bg-muted/70 px-2.5 py-1 transition-colors"
                title={`${user.name} (${user.role})`}
              >
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                  {user.name?.[0]?.toUpperCase() ?? "U"}
                </div>
                <div className="text-left hidden lg:block leading-none pr-1">
                  <p className="text-xs font-semibold">{user.name?.split(" ")[0]}</p>
                  <p className="text-[10px] text-muted-foreground capitalize mt-0.5">
                    {user.role?.toLowerCase()}
                  </p>
                </div>
              </Link>

              <LogoutButton variant="outline" className="h-8 px-2.5 text-xs" />
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>

              <Link href="/register">
                <Button size="sm">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <ThemeToggle />
          <MobileNav session={session} />
        </div>
      </div>
    </header>
  );
}