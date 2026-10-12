import { redirect } from "next/navigation";

export default function InstitutesVerificationRedirect() {
  redirect("/admin/verification");
}
