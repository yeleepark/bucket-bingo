/** 빌드 시점이 아니라 실제로 쓸 때 확인한다(로그인·미리보기 화면은 키 없이도 뜬다). */
export function supabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase 환경 변수가 없습니다. .env.example을 .env.local로 복사해 값을 채워 주세요.",
    );
  }
  return { url, key };
}
