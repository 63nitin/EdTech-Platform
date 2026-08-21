import { requireAuth } from "@/lib/permissions";
import { User, Mail, Shield, Calendar, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "My Profile",
  description: "Your EduStay account information.",
};

const roleConfig = {
  USER: {
    label: "Student / Parent",
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  OWNER: {
    label: "Institute Owner",
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  },
  ADMIN: {
    label: "Administrator",
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  },
} as const;

interface InfoRowProps {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
}

function InfoRow({ icon: Icon, label, value }: InfoRowProps) {
  return (
    <div className="flex items-start gap-4 py-4 border-b last:border-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          {label}
        </p>
        <div className="mt-0.5 text-sm font-medium">{value}</div>
      </div>
    </div>
  );
}

export default async function ProfilePage() {
  const session = await requireAuth();
  const user = session.user;

  const role = (user.role as keyof typeof roleConfig) ?? "USER";
  const roleInfo = roleConfig[role] ?? roleConfig.USER;

  const initials = user.name
    ?.split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() ?? "?";

  // Detect sign-in method: Google OAuth users have a googleusercontent.com image
  const isGoogle = user.image?.includes("googleusercontent.com") ?? false;
  const signInMethod = isGoogle ? "Google" : "Email & Password";

  return (
    <div className="p-6 md:p-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your account information on EduStay.
        </p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Avatar Card */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-5">
            {/* Avatar */}
            <div className="relative">
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.image}
                  alt={user.name ?? "User"}
                  className="h-20 w-20 rounded-full object-cover ring-2 ring-border"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold ring-2 ring-border">
                  {initials}
                </div>
              )}
            </div>

            {/* Name + role */}
            <div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">{user.email}</p>
              <div className="mt-2">
                <Badge
                  variant="outline"
                  className={`text-xs font-medium ${roleInfo.className}`}
                >
                  {roleInfo.label}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="rounded-2xl border bg-card px-6 shadow-sm">
          <InfoRow
            icon={User}
            label="Full Name"
            value={user.name ?? "—"}
          />
          <InfoRow
            icon={Mail}
            label="Email Address"
            value={user.email ?? "—"}
          />
          <InfoRow
            icon={Shield}
            label="Account Role"
            value={
              <Badge
                variant="outline"
                className={`text-xs font-medium ${roleInfo.className}`}
              >
                {roleInfo.label}
              </Badge>
            }
          />
          <InfoRow
            icon={Globe}
            label="Sign-in Method"
            value={signInMethod}
          />
        </div>

        {/* Note */}
        <p className="text-xs text-muted-foreground text-center">
          Profile editing is coming soon. Contact support to update your details.
        </p>
      </div>
    </div>
  );
}
