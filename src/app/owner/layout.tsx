import { auth } from "@/auth";
import { OwnerSidebar } from "@/components/owner/owner-sidebar";

export default async function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  const isOwnerOrAdmin =
    session?.user?.role === "OWNER" || session?.user?.role === "ADMIN";

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Desktop Sidebar (only visible when logged in as Owner/Admin) */}
      {isOwnerOrAdmin && (
        <div className="hidden md:flex">
          <OwnerSidebar />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
