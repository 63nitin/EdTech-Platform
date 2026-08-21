import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import {
  getInstituteBySlug,
  getCoursesByInstituteId,
} from "@/lib/institute-queries";
import { getReviewsByInstituteId } from "@/lib/review-queries";
import { isInstituteBookmarked } from "@/lib/bookmark-queries";
import { auth } from "@/auth";
import { ProfileCover } from "@/components/institute/profile/profile-cover";
import { ProfileOverview } from "@/components/institute/profile/profile-overview";
import { ProfileInfo } from "@/components/institute/profile/profile-info";
import { ProfileLocation } from "@/components/institute/profile/profile-location";
import { ProfileContact } from "@/components/institute/profile/profile-contact";
import { ProfileFacilities } from "@/components/institute/profile/profile-facilities";
import { ProfileCourses } from "@/components/institute/profile/profile-courses";
import { ProfileReviews } from "@/components/institute/profile/profile-reviews";
import { ProfileContactCard } from "@/components/institute/profile/profile-contact-card";

// ── Types ─────────────────────────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ slug: string }>;
}

// ── Dynamic Metadata ──────────────────────────────────────────────────────────

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const institute = await getInstituteBySlug(slug);

  if (!institute) {
    return {
      title: "Institute Not Found",
      description: "The institute you are looking for could not be found.",
    };
  }

  return {
    title: `${institute.name} — ${institute.city} | EduStay`,
    description: institute.description.slice(0, 160),
    openGraph: {
      title: institute.name,
      description: institute.description.slice(0, 160),
      images: institute.images.length > 0 ? [institute.images[0]] : [],
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function InstituteProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const institute = await getInstituteBySlug(slug);

  if (!institute) notFound();

  const courses = await getCoursesByInstituteId(institute.id);
  const reviews = await getReviewsByInstituteId(institute.id);
  const session = await auth();
  const isBookmarked = await isInstituteBookmarked(institute.id);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <Link
          href="/institutes"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Institutes
        </Link>
      </div>

      {/* Cover Image */}
      <div className="container mx-auto px-0 md:px-4">
        <ProfileCover
          name={institute.name}
          category={institute.category}
          city={institute.city}
          state={institute.state}
          rating={institute.rating}
          totalReviews={institute.totalReviews}
          isVerified={institute.isVerified}
          images={institute.images}
          instituteId={institute.id}
          isBookmarked={isBookmarked}
        />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">

          {/* ── LEFT / MAIN COLUMN ─────────────────────────────────── */}
          <div className="flex-1 space-y-6 min-w-0">

            {/* Overview */}
            <ProfileOverview
              name={institute.name}
              description={institute.description}
            />

            {/* Info Grid */}
            <ProfileInfo
              category={institute.category}
              startingFee={institute.startingFee}
              rating={institute.rating}
              totalReviews={institute.totalReviews}
              isVerified={institute.isVerified}
            />

            {/* Location */}
            <ProfileLocation
              address={institute.address}
              city={institute.city}
              state={institute.state}
              pincode={institute.pincode}
            />

            {/* Contact (inline — visible on mobile, hidden on lg since sidebar has it) */}
            {(institute.phone || institute.email || institute.website) && (
              <div className="lg:hidden">
                <ProfileContact
                  phone={institute.phone}
                  email={institute.email}
                  website={institute.website}
                />
              </div>
            )}

            {/* Facilities */}
            <ProfileFacilities
              category={institute.category}
              facilities={institute.facilities}
            />

            {/* Courses */}
            <ProfileCourses
              courses={courses}
              startingFee={institute.startingFee}
            />

            {/* Reviews */}
            <ProfileReviews
              instituteId={institute.id}
              rating={institute.rating}
              totalReviews={institute.totalReviews}
              instituteName={institute.name}
              reviews={reviews}
              currentUser={session?.user || null}
            />
          </div>

          {/* ── RIGHT SIDEBAR (sticky contact card) ─────────────────── */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <ProfileContactCard
              name={institute.name}
              phone={institute.phone}
              email={institute.email}
              website={institute.website}
              rating={institute.rating}
              totalReviews={institute.totalReviews}
              startingFee={institute.startingFee}
              isVerified={institute.isVerified}
              instituteId={institute.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
