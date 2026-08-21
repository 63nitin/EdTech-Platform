import { requireRole } from "@/lib/permissions";
import { redirect } from "next/navigation";
import { OwnerSidebar } from "@/components/owner/owner-sidebar";
import { OwnerMobileNav } from "@/components/owner/owner-mobile-nav";
import { auth } from "@/auth";
import { LogOut } from "lucide-react";
import { LogoutButton } from "@/components/auth/logout-button";

export default async function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireRole(["OWNER", "ADMIN"]);

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <OwnerSidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top bar */}
        <header className="flex h-14 items-center justify-between border-b bg-background/95 px-6 backdrop-blur-sm sticky top-16 z-30">
          {/* Mobile nav */}
          <div className="md:hidden">
            <OwnerMobileNav />
          </div>
          <div className="hidden md:block" />

          {/* User info */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold leading-none">
                {session.user.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground capitalize">
                {session.user.role?.toLowerCase()}
              </p>
            </div>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
              {session.user.name?.[0]?.toUpperCase() ?? "O"}
            </div>
            <LogoutButton />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
