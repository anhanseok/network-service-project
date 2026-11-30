import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// 로그인하지 않은 사람은 /login 으로 보낸다.
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  const { data: { user } } = await supabase.auth.getUser();
  const onLogin = request.nextUrl.pathname.startsWith("/login");
  const onPublic = request.nextUrl.pathname.startsWith("/live"); // 공개 화면: 로그인 없이

  // 임시(2026-11-30, 네트워크서비스 평가용): 로그인 없이 관리자 화면을 연다.
  // DB 권한은 supabase/demo_open.sql. 되돌릴 때는 false + demo_close.sql
  const DEMO_OPEN = true;

  if (!DEMO_OPEN && !user && !onLogin && !onPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }
  // 로그인 해제 중에는 로그인·계정 화면도 대시보드로 보낸다
  const onAccount = request.nextUrl.pathname.startsWith("/account");
  if ((DEMO_OPEN && (onLogin || onAccount)) || (user && onLogin)) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }
  return response;
}
