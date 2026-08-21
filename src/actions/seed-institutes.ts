"use server";

import { revalidatePath } from "next/cache";
import { connectToDatabase } from "@/lib/mongodb";
import Institute from "@/models/Institute";
import User from "@/models/User";
import Review from "@/models/Review";
import { generateUniqueSlug } from "@/lib/slug";
import { updateInstituteRating } from "@/lib/review-rating";

const SAMPLE_INSTITUTES = [
  {
    name: "Apex International Academy",
    category: "Coaching Center",
    description: "Premier institute specializing in IIT-JEE, NEET, and Foundation courses with proven top AIR rankers.",
    address: "Plot 12, Education Hub, Tonk Road",
    city: "Jaipur",
    state: "Rajasthan",
    startingFee: 75000,
    rating: 4.9,
    totalReviews: 248,
    isVerified: true,
    facilities: ["Library", "WiFi", "Sports"],
    images: [
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    name: "St. Xavier's Senior Secondary School",
    category: "School",
    description: "Excellence in holistic K-12 CBSE education featuring modern science labs, sports complex, and robotics club.",
    address: "45 Church Road, C-Scheme",
    city: "Jaipur",
    state: "Rajasthan",
    startingFee: 60000,
    rating: 4.7,
    totalReviews: 182,
    isVerified: true,
    facilities: ["Library", "Transport", "Sports"],
    images: [
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    name: "Vanguard Institute of Engineering & Technology",
    category: "College",
    description: "Top-tier private engineering college offering B.Tech in AI, Computer Science, and Data Science with 95%+ placement record.",
    address: "Knowledge Park III",
    city: "Greater Noida",
    state: "Uttar Pradesh",
    startingFee: 125000,
    rating: 4.6,
    totalReviews: 310,
    isVerified: true,
    facilities: ["Library", "Hostel", "Transport", "WiFi", "Sports"],
    images: [
      "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    name: "Resonance Medical Academy",
    category: "Coaching Center",
    description: "Dedicated NEET & Biology coaching for medical aspirants with expert faculty and weekly mock test series.",
    address: "Indira Nagar, Near Metro Pillar 42",
    city: "Lucknow",
    state: "Uttar Pradesh",
    startingFee: 85000,
    rating: 4.8,
    totalReviews: 142,
    isVerified: true,
    facilities: ["Library", "WiFi"],
    images: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    name: "Delhi Public Global School",
    category: "School",
    description: "World-class ICSE curriculum with international student exchange programs, swimming pool, and digital classrooms.",
    address: "Sector 62, Golf Course Road",
    city: "Gurugram",
    state: "Haryana",
    startingFee: 95000,
    rating: 4.8,
    totalReviews: 95,
    isVerified: true,
    facilities: ["Library", "Hostel", "Transport", "WiFi", "Sports"],
    images: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    name: "Silicon Valley Design & Coding School",
    category: "Vocational",
    description: "Intensive 6-month Full Stack Web Development, UI/UX Design, and Cloud Engineering Bootcamp with job guarantee.",
    address: "Koramangala 4th Block",
    city: "Bengaluru",
    state: "Karnataka",
    startingFee: 45000,
    rating: 4.9,
    totalReviews: 520,
    isVerified: true,
    facilities: ["WiFi"],
    images: [
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    name: "Allen Career Institute Campus",
    category: "Coaching Center",
    description: "Renowned test prep institute for JEE Main, JEE Advanced, and Olympiads with personalized mentoring.",
    address: "Rajeev Gandhi Nagar",
    city: "Kota",
    state: "Rajasthan",
    startingFee: 110000,
    rating: 4.9,
    totalReviews: 840,
    isVerified: true,
    facilities: ["Library", "WiFi", "Sports"],
    images: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    name: "National School of Commerce & Finance",
    category: "College",
    description: "Specialized institution offering B.Com (Hons), CA Foundation, and Financial Analyst programs.",
    address: "Park Street, Central",
    city: "Kolkata",
    state: "West Bengal",
    startingFee: 55000,
    rating: 4.5,
    totalReviews: 116,
    isVerified: false,
    facilities: ["Library", "WiFi"],
    images: [
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1000&auto=format&fit=crop"
    ]
  }
];

export async function seedSampleInstitutes() {
  try {
    await connectToDatabase();

    // Check or find/create a fallback system owner user for sample institutes
    let owner = await User.findOne({ role: "ADMIN" });
    if (!owner) {
      owner = await User.findOne();
    }

    if (!owner) {
      // Create a default admin/system user if none exists
      owner = await User.create({
        name: "System Admin",
        email: "admin@edustay.com",
        password: "hashedpassword123",
        role: "ADMIN"
      });
    }

    let createdCount = 0;

    for (const sample of SAMPLE_INSTITUTES) {
      const slug = await generateUniqueSlug(sample.name);
      
      // Upsert by name
      let institute = await Institute.findOne({ name: sample.name });
      if (!institute) {
        institute = await Institute.create({
          ...sample,
          slug,
          owner: owner._id,
          status: "APPROVED",
          phone: "9876543210",
          email: `contact@${slug}.com`,
          website: `https://${slug}.com`
        });
        createdCount++;
      } else {
        // Update status to approved if it exists
        institute.status = "APPROVED";
        institute.facilities = sample.facilities || [];
        if (!institute.images || institute.images.length === 0) {
          institute.images = sample.images;
        }
        if (!institute.startingFee) {
          institute.startingFee = sample.startingFee;
        }
        await institute.save();
      }

      // Seed Reviews
      const reviewCount = await Review.countDocuments({ institute: institute._id });
      if (reviewCount === 0) {
        // Create 2 mock reviews
        const mockReviews = [
          {
            user: owner._id,
            institute: institute._id,
            rating: Math.floor(Math.random() * 2) + 4, // 4 or 5
            comment: "Great facilities and experienced faculty. Highly recommended!",
            status: "APPROVED"
          },
          {
            user: owner._id, // Ideally another user, but using owner for simplicity
            institute: institute._id,
            rating: Math.floor(Math.random() * 2) + 3, // 3 or 4
            comment: "Good experience overall, but there's room for improvement.",
            status: "APPROVED"
          }
        ];
        
        // Remove unique index conflict by ensuring only 1 review per user if we don't have multiple users
        // Since we only have owner guaranteed, let's just create 1 review
        await Review.create({
          user: owner._id,
          institute: institute._id,
          rating: sample.rating >= 4 ? 5 : 4,
          comment: "Excellent institute! The infrastructure and faculty are top notch.",
          status: "APPROVED"
        });
      }

      await updateInstituteRating(institute._id.toString());
    }

    revalidatePath("/institutes");
    revalidatePath("/admin/institutes");

    return {
      success: true,
      message: `Successfully seeded ${createdCount} sample institutes (all set to APPROVED).`
    };
  } catch (error) {
    console.error("Seed error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to seed sample institutes."
    };
  }
}
