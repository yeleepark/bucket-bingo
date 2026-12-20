# 백빙고 (bucket-bingo)

친구들과 1년 동안 하는 100칸 빙고 웹서비스.

## 개발

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```

## 브랜치 전략
`main` ← `dev` ← `feature/*`. 기능별 브랜치에서 작업 후 `dev`로 PR.
