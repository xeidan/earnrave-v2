import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");

  if (!tokenHash || type !== "invite") {
    return NextResponse.redirect(`${origin}/admin/login?error=invalid_invite`);
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type: "invite",
  });

  if (error) {
    return NextResponse.redirect(`${origin}/admin/login?error=invite_expired`);
  }

  await supabase.auth.signOut();

  return NextResponse.redirect(`${origin}/admin/login?message=invitation_verified`);
}
