"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (city.trim()) params.set("city", city.trim());

    router.push(`/institutes${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 flex max-w-3xl flex-col gap-3 rounded-2xl border bg-background p-3 shadow-lg md:flex-row"
    >
      <div className="flex flex-1 items-center gap-3 px-3">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input
          id="hero-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search schools, coaching or colleges..."
          className="w-full bg-transparent py-3 outline-none"
        />
      </div>

      <div className="hidden w-px bg-border md:block" />

      <div className="flex items-center gap-3 px-3">
        <MapPin className="h-5 w-5 text-muted-foreground" />
        <input
          id="hero-city"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Location"
          className="w-full bg-transparent py-3 outline-none"
        />
      </div>

      <Button type="submit" size="lg">
        Search
      </Button>
    </form>
  );
}
