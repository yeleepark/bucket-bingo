import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** 카카오 로그인 후 돌아오는 주소. 코드를 세션 쿠키로 교환한다. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL("/", request.url));
    console.error("카카오 로그인 세션 교환 실패:", error.message);
  }
  return NextResponse.redirect(new URL("/login?error=oauth", request.url));
}
