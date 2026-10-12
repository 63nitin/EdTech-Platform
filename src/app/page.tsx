import Link from "next/link";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Search,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { HeroSearchBar } from "@/components/shared/hero-search-bar";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            {/* Top Badges */}
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/60 px-4 py-1.5 text-xs sm:text-sm">
                <GraduationCap className="h-4 w-4 text-primary" />
                Discover better education choices
              </div>

              <Link
                href="/owner/institutes/new"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                List your institute for free — No login required →
              </Link>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl">
              Find the right institute
              <span className="block text-primary">
                for your future.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Discover, compare and connect with trusted schools,
              coaching centers, colleges and training institutes.
            </p>

            {/* Direct Action Buttons: Add Institute without login & Explore */}
            <div className="mt-8 mb-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/owner/institutes/new">
                <Button
                  size="lg"
                  className="gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-semibold shadow-md shadow-amber-500/20 hover:shadow-amber-500/30 transition-all text-sm sm:text-base px-6 h-12"
                >
                  <Building2 className="h-4 w-4" />
                  Add Your Institute (Free)
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              <Link href="/institutes">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-border/80 hover:bg-muted text-sm sm:text-base px-6 h-12"
                >
                  <Search className="h-4 w-4" />
                  Explore Institutes
                </Button>
              </Link>
            </div>

            {/* Search Bar */}
            <HeroSearchBar />

            {/* Popular Tags */}
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
              <span>Popular:</span>

              <Link
                href="/institutes?q=CBSE"
                className="underline-offset-2 hover:text-foreground hover:underline"
              >
                CBSE Schools
              </Link>

              <Link
                href="/institutes?q=IIT-JEE"
                className="underline-offset-2 hover:text-foreground hover:underline"
              >
                IIT-JEE Coaching
              </Link>

              <Link
                href="/institutes?q=NEET"
                className="underline-offset-2 hover:text-foreground hover:underline"
              >
                NEET Coaching
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 py-16 md:grid-cols-3">
          <div className="rounded-2xl border bg-background p-6">
            <div className="mb-4 w-fit rounded-xl bg-primary/10 p-3">
              <Search className="h-6 w-6 text-primary" />
            </div>

            <h3 className="text-xl font-semibold">
              Discover
            </h3>

            <p className="mt-2 text-muted-foreground">
              Find educational institutes based on your location,
              budget and goals.
            </p>
          </div>

          <div className="rounded-2xl border bg-background p-6">
            <div className="mb-4 w-fit rounded-xl bg-primary/10 p-3">
              <Building2 className="h-6 w-6 text-primary" />
            </div>

            <h3 className="text-xl font-semibold">
              Compare & List
            </h3>

            <p className="mt-2 text-muted-foreground">
              Compare institutes and list your own institute for free to reach thousands of students.
            </p>
          </div>

          <div className="rounded-2xl border bg-background p-6">
            <div className="mb-4 w-fit rounded-xl bg-primary/10 p-3">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>

            <h3 className="text-xl font-semibold">
              Choose
            </h3>

            <p className="mt-2 text-muted-foreground">
              Make confident education decisions with information
              that matters.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold md:text-5xl">
          Ready to find or list an institute?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Explore educational opportunities or register your institute on EduStay in just a few minutes.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/owner/institutes/new">
            <Button size="lg" className="gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold">
              <Building2 className="h-4 w-4" />
              Add Your Institute (Free)
            </Button>
          </Link>

          <Link href="/institutes">
            <Button size="lg" variant="outline">
              Explore Institutes
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}