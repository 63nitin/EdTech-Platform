"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Compass,
  School,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  LayoutDashboard,
  Building2,
  Heart,
  MessageSquare,
  User,
  LogOut,
  LogIn,
  UserPlus,
  Sparkles,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "./theme-toggle";
import { LogoutButton } from "@/components/auth/logout-button";
import { Button } from "@/components/ui/button";

type UserSession = {
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string | null;
    image?: string | null;
  } | null;
} | null;

interface MobileNavProps {
  session?: UserSession;
}

const mainNavLinks = [
  {
    label: "Discover",
    href: "/institutes",
    icon: Compass,
    description: "Browse all educational institutes",
  },
  {
    label: "Schools",
    href: "/schools",
    icon: School,
    description: "CBSE, ICSE, IB & state boards",
  },
  {
    label: "Coaching",
    href: "/coaching",
    icon: BookOpen,
    description: "JEE, NEET, UPSC & competitive prep",
  },
  {
    label: "Colleges",
    href: "/colleges",
    icon: GraduationCap,
    description: "Universities, degrees & higher ed",
  },
];

export function MobileNav({ session }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const user = session?.user;
  const isAdmin = user?.role === "ADMIN";
  const isOwner = user?.role === "OWNER" || isAdmin;

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-background text-foreground transition-colors hover:bg-muted md:hidden"
        aria-label="Open mobile navigation menu"
      >
        <Menu className="h-5 w-5" />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[88vw] max-w-sm p-0 flex flex-col h-full bg-background border-l shadow-2xl"
      >
        {/* Header Branding */}
        <div className="flex items-center justify-between border-b px-5 py-4 shrink-0 bg-muted/20">
          <div onClick={() => setOpen(false)}>
            <Logo />
          </div>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* User Profile Card (if logged in) */}
          {user ? (
            <div className="rounded-2xl border bg-card/60 p-4 shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-base border border-primary/20">
                  {user.name?.[0]?.toUpperCase() ?? "U"}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-sm leading-tight">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground mt-0.5">
                    {user.email}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${
                        isAdmin
                          ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                          : isOwner
                          ? "bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {isAdmin ? "Admin" : isOwner ? "Institute Owner" : "Student"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-center">
              <p className="text-sm font-semibold">Join EduStay</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Explore institutes, reviews & comparisons
              </p>
            </div>
          )}

          {/* ADMIN HIGHLIGHT SECTION */}
          {isAdmin && (
            <div className="space-y-2 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3.5 dark:border-amber-500/20">
              <div className="flex items-center gap-1.5 px-1 pb-1">
                <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  Admin Control Panel
                </p>
              </div>

              <Link
                href="/admin/verification"
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                  isActive("/admin/verification")
                    ? "bg-amber-600 text-white shadow-sm"
                    : "bg-amber-500/10 text-amber-900 dark:text-amber-200 hover:bg-amber-500/20"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                  <span>Institute Verification</span>
                </div>
                <span className="rounded-full bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5">
                  Review
                </span>
              </Link>

              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  pathname === "/admin"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
                <span>Admin Dashboard</span>
              </Link>

              <Link
                href="/admin/institutes"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  pathname.startsWith("/admin/institutes")
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span>Manage Institutes</span>
              </Link>
            </div>
          )}

          {/* MAIN EXPLORE LINKS */}
          <div className="space-y-1">
            <p className="px-1 pb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Explore Institutes
            </p>
            {mainNavLinks.map((link) => {
              const active = isActive(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-foreground hover:bg-muted/80"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      active
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-none">{link.label}</p>
                    <p
                      className={`text-[11px] truncate mt-1 ${
                        active ? "text-primary-foreground/80" : "text-muted-foreground"
                      }`}
                    >
                      {link.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* DASHBOARD / STUDENT LINKS (IF LOGGED IN) */}
          {user && (
            <div className="space-y-1 pt-2 border-t">
              <p className="px-1 pb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Personal Dashboard
              </p>

              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  pathname === "/dashboard"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-foreground hover:bg-muted/80"
                }`}
              >
                <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
                <span>Dashboard Overview</span>
              </Link>

              <Link
                href="/dashboard/bookmarks"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive("/dashboard/bookmarks")
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-foreground hover:bg-muted/80"
                }`}
              >
                <Heart className="h-4 w-4 text-rose-500" />
                <span>Saved Bookmarks</span>
              </Link>

              <Link
                href="/dashboard/enquiries"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive("/dashboard/enquiries")
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-foreground hover:bg-muted/80"
                }`}
              >
                <MessageSquare className="h-4 w-4 text-violet-500" />
                <span>My Enquiries</span>
              </Link>

              {isOwner && !isAdmin && (
                <Link
                  href="/owner"
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive("/owner")
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-foreground hover:bg-muted/80"
                  }`}
                >
                  <Building2 className="h-4 w-4 text-blue-500" />
                  <span>Owner Portal</span>
                </Link>
              )}
            </div>
          )}

          {/* THEME TOGGLE CARD */}
          <div className="rounded-2xl border bg-muted/30 p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-background border">
                <Sparkles className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs font-semibold leading-none">Appearance</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Toggle light or dark mode</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>

        {/* Sticky Drawer Footer with Action Buttons */}
        <div className="border-t bg-background/95 p-5 backdrop-blur shrink-0 space-y-2.5">
          {user ? (
            <div onClick={() => setOpen(false)}>
              <LogoutButton
                variant="destructive"
                className="w-full justify-center gap-2 font-medium"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </LogoutButton>
            </div>
          ) : (
            <div className="space-y-2">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block"
              >
                <Button variant="outline" className="w-full justify-center gap-2 font-semibold">
                  <LogIn className="h-4 w-4" />
                  Log in
                </Button>
              </Link>

              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="block"
              >
                <Button className="w-full justify-center gap-2 font-semibold shadow-sm">
                  <UserPlus className="h-4 w-4" />
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}