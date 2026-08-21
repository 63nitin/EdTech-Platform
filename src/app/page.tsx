import Link from "next/link";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { HeroSearchBar } from "@/components/shared/hero-search-bar";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-muted px-4 py-2 text-sm">
              <GraduationCap className="h-4 w-4" />
              Discover better education choices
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

            <HeroSearchBar />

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
              Compare
            </h3>

            <p className="mt-2 text-muted-foreground">
              Compare institutes, courses, facilities and fees before
              making your decision.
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
          Ready to find your next institute?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Explore educational opportunities and find the place that
          matches your goals.
        </p>

        <Link href="/institutes">
          <Button size="lg" className="mt-8">
            Explore Institutes
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </section>
    </>
  );
}