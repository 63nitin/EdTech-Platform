"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { NAV_LINKS } from "@/lib/constants";
import { ThemeToggle } from "./theme-toggle";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        className="inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="h-6 w-6" />
      </SheetTrigger>

      <SheetContent side="right">
        <nav className="mt-10 flex flex-col gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-lg font-medium transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}

          <ThemeToggle />

          <Link href="/login">
            <button className="w-full rounded-md border px-4 py-2">
              Log in
            </button>
          </Link>

          <Link href="/register">
            <button className="w-full rounded-md bg-primary px-4 py-2 text-primary-foreground">
              List Your Institute
            </button>
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}