"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  BookOpen,
  Star,
  MessageSquare,
  Settings,
} from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    href: "/owner",
    icon: LayoutDashboard,
  },
  {
    label: "My Institutes",
    href: "/owner/institutes",
    icon: Building2,
  },
  {
    label: "Courses",
    href: "/owner/courses",
    icon: BookOpen,
  },
  {
    label: "Reviews",
    href: "/owner/reviews",
    icon: Star,
  },
  {
    label: "Enquiries",
    href: "/owner/enquiries",
    icon: MessageSquare,
  },
  {
    label: "Settings",
    href: "/owner/settings",
    icon: Settings,
  },
];

export function OwnerSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/owner") return pathname === "/owner";
    return pathname.startsWith(href);
  };

  return (
    <aside className="flex w-64 flex-shrink-0 flex-col border-r bg-card/50">
      {/* Logo / Brand */}
      <div className="flex items-center gap-2 border-b px-6 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Building2 className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight">EduStay</p>
          <p className="text-[11px] text-muted-foreground">Owner Panel</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t px-4 py-4">
        <p className="text-center text-[11px] text-muted-foreground">
          © 2025 EduStay
        </p>
      </div>
    </aside>
  );
}
