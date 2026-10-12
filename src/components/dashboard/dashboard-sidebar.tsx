"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Heart,
  Star,
  MessageSquare,
  User,
  GraduationCap,
  ShieldCheck,
  Building2,
} from "lucide-react";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Bookmarks", href: "/dashboard/bookmarks", icon: Heart },
  { label: "My Reviews", href: "/dashboard/reviews", icon: Star },
  { label: "My Enquiries", href: "/dashboard/enquiries", icon: MessageSquare },
  { label: "Profile", href: "/dashboard/profile", icon: User },
];

type DashboardSidebarProps = {
  role?: string;
};

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  const isAdmin = role === "ADMIN";
  const isOwner = role === "OWNER" || role === "ADMIN";

  return (
    <aside className="flex w-64 flex-shrink-0 flex-col border-r bg-card/50">
      {/* Logo / Brand */}
      <div className="flex items-center gap-2 border-b px-6 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <GraduationCap className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight">EduStay</p>
          <p className="text-[11px] text-muted-foreground">
            {isAdmin ? "Admin Panel" : isOwner ? "Owner Panel" : "Student Panel"}
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        <p className="px-3 pb-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
          Student Portal
        </p>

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

        {/* Admin Navigation Section */}
        {isAdmin && (
          <div className="pt-4 mt-4 border-t">
            <p className="px-3 pb-2 text-[10px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
              Admin & Verification
            </p>
            <div className="space-y-1">
              <Link
                href="/admin/verification"
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-all duration-150 ${
                  pathname.startsWith("/admin/verification")
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-amber-700 dark:text-amber-300 hover:bg-amber-500/10"
                }`}
              >
                <ShieldCheck className="h-4 w-4 flex-shrink-0 text-amber-500" />
                Institute Verification
              </Link>

              <Link
                href="/admin"
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                  pathname === "/admin"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <LayoutDashboard className="h-4 w-4 flex-shrink-0" />
                Admin Dashboard
              </Link>

              <Link
                href="/admin/institutes"
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                  pathname.startsWith("/admin/institutes") && !pathname.startsWith("/admin/institutes/verification")
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Building2 className="h-4 w-4 flex-shrink-0" />
                Manage Institutes
              </Link>
            </div>
          </div>
        )}

        {/* Owner Management Section */}
        {isOwner && !isAdmin && (
          <div className="pt-4 mt-4 border-t">
            <p className="px-3 pb-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
              Owner Portal
            </p>
            <Link
              href="/owner"
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                pathname.startsWith("/owner")
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Building2 className="h-4 w-4 flex-shrink-0" />
              Owner Panel
            </Link>
          </div>
        )}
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
