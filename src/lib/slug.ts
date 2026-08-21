import Institute from "@/models/Institute";

export async function generateUniqueSlug(
  name: string,
  excludeId?: string
) {
  const baseSlug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  let slug = baseSlug;

  let counter = 1;

  while (true) {
    const existingInstitute = await Institute.findOne({
      slug,
      ...(excludeId && {
        _id: { $ne: excludeId },
      }),
    });

    if (!existingInstitute) {
      return slug;
    }

    slug = `${baseSlug}-${counter}`;

    counter++;
  }
}