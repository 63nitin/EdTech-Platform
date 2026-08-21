import { Globe, Mail, Phone } from "lucide-react";

interface ProfileContactProps {
  phone?: string;
  email?: string;
  website?: string;
}

export function ProfileContact({ phone, email, website }: ProfileContactProps) {
  const hasContact = phone || email || website;

  if (!hasContact) return null;

  const contactItems = [
    phone && {
      icon: Phone,
      label: "Phone",
      value: phone,
      href: `tel:${phone}`,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    email && {
      icon: Mail,
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    website && {
      icon: Globe,
      label: "Website",
      value: website.replace(/^https?:\/\//, ""),
      href: website.startsWith("http") ? website : `https://${website}`,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ].filter(Boolean) as {
    icon: typeof Phone;
    label: string;
    value: string;
    href: string;
    color: string;
    bg: string;
  }[];

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="rounded-lg bg-primary/10 p-2">
          <Phone className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">Contact</h2>
      </div>

      <div className="flex flex-col gap-3">
        {contactItems.map(({ icon: Icon, label, value, href, color, bg }) => (
          <a
            key={label}
            href={href}
            target={label === "Website" ? "_blank" : undefined}
            rel={label === "Website" ? "noopener noreferrer" : undefined}
            className="group flex items-center gap-3 rounded-xl border bg-background p-4 transition-all hover:border-primary/30 hover:shadow-sm"
          >
            <div className={`rounded-lg p-2 ${bg} transition-transform group-hover:scale-110`}>
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {label}
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                {value}
              </p>
            </div>
            <span className="text-xs font-medium text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
              {label === "Phone" ? "Call" : label === "Email" ? "Email" : "Visit"} →
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
