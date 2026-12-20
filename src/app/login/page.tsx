import type { Metadata } from "next";
import { Suspense } from "react";
import { Button, Masthead } from "@/components";
import { signInWithKakao } from "../auth/actions";

export const metadata: Metadata = { title: "로그인 · 백빙고" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <>
      <Masthead left="VOL. 001" right="P.00" />
      <main className="mx-auto flex max-w-[420px] flex-col gap-6 px-5 pt-16">
        <h1 className="font-display text-[88px] leading-[0.95]">백빙고</h1>
        <p className="text-[16px] leading-normal text-ink-2">
          친구들과 1년 동안 채우는 100칸 빙고
        </p>
        <form action={signInWithKakao}>
          <Button type="submit" className="w-full">
            카카오로 시작하기
          </Button>
        </form>
        <Suspense>
          <LoginError searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

async function LoginError({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  if (!(await searchParams).error) return null;
  return (
    <p role="alert" className="text-[14px] font-bold">
      로그인하지 못했어요. 다시 시도해 주세요.
    </p>
  );
}
