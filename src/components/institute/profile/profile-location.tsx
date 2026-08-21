import { MapPin, Navigation } from "lucide-react";

interface ProfileLocationProps {
  address: string;
  city: string;
  state: string;
  pincode?: string;
}

export function ProfileLocation({
  address,
  city,
  state,
  pincode,
}: ProfileLocationProps) {
  const fullAddress = [address, city, state, pincode].filter(Boolean).join(", ");
  const mapsQuery = encodeURIComponent(fullAddress);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="rounded-lg bg-primary/10 p-2">
          <MapPin className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">Location</h2>
      </div>

      {/* Address text */}
      <div className="mb-4 rounded-xl border bg-muted/40 p-4">
        <p className="font-semibold text-foreground">{address}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {city}, {state}
          {pincode ? ` — ${pincode}` : ""}
        </p>
      </div>

      {/* Static map placeholder + Get Directions */}
      <div className="relative overflow-hidden rounded-xl border bg-muted/30">
        {/* Map grid pattern background */}
        <div
          className="h-36 w-full"
          style={{
            backgroundImage: `
              linear-gradient(var(--border) 1px, transparent 1px),
              linear-gradient(90deg, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "32px 32px",
          }}
        >
          <div className="flex h-full items-center justify-center">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg">
                <MapPin className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xs font-medium">
                {city}, {state}
              </span>
            </div>
          </div>
        </div>

        {/* Get Directions overlay button */}
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-md transition-opacity hover:opacity-90"
        >
          <Navigation className="h-3.5 w-3.5" />
          Get Directions
        </a>
      </div>
    </div>
  );
}
