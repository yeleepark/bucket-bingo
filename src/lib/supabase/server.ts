import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { supabaseEnv } from "./env";

/** 서버 컴포넌트·서버 액션·라우트 핸들러용 클라이언트. 요청마다 새로 만든다. */
export async function createClient() {
  // supabase-js가 세션 만료 확인에 Date.now()를 쓰므로 사전 렌더링에서 제외한다
  await connection();
  const store = await cookies();
  const { url, key } = supabaseEnv();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(list) {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // 서버 컴포넌트에서는 쿠키를 쓸 수 없다. 세션 갱신은 proxy.ts가 맡는다.
        }
      },
    },
  });
}
