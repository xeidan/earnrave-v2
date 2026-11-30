import { redirect } from "next/navigation";

export default function LegacyEducationRedirect() {
  redirect("/dashboard/learn");
}
