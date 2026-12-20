# 백빙고 (bucket-bingo)

친구들과 1년 동안 하는 100칸 빙고 웹서비스.

## 개발

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm test
pnpm build
```

## 로그인 설정 (최초 1회)

1. Supabase 프로젝트를 만들고 `.env.example`을 `.env.local`로 복사해 URL과 anon(publishable) 키를 넣는다.
2. DB 스키마를 적용한다(스키마는 이 레포에 포함하지 않는다).
3. Kakao Developers에서 앱을 만들고 카카오 로그인을 켠다. Redirect URI는 `https://<프로젝트>.supabase.co/auth/v1/callback`.
4. Supabase 대시보드 Authentication의 Kakao provider에 REST API 키와 Client Secret을 넣는다.
5. Supabase의 Redirect URLs에 `http://localhost:3000/auth/callback`과 배포 주소의 `/auth/callback`을 추가한다.

## 브랜치 전략
`main` ← `dev` ← `feature/*`. 기능별 브랜치에서 작업 후 `dev`로 PR.
