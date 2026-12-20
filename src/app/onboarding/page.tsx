import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Masthead, PageTitle, SectionHeader } from "@/components";
import { defaultSeason } from "@/lib/season";
import { getViewer } from "@/lib/viewer";
import { createGroup, joinGroup, saveNickname } from "./actions";
import { OnboardingForm } from "./OnboardingForm";

export const metadata: Metadata = { title: "시작하기 · 백빙고" };

export default function OnboardingPage() {
  return (
    <>
      <Masthead left="VOL. 001" right="P.00" />
      <main className="mx-auto flex max-w-[480px] flex-col gap-5 py-5">
        <Suspense fallback={<p className="mx-5 text-ink-3">불러오는 중</p>}>
          <Steps />
        </Suspense>
      </main>
    </>
  );
}

async function Steps() {
  const { nickname, group } = await getViewer();

  if (!nickname) {
    return (
      <>
        <PageTitle meta="1 / 2">뭐라고 부를까요?</PageTitle>
        <OnboardingForm
          key="nickname"
          action={saveNickname}
          name="nickname"
          label="닉네임"
          submit="다음"
          maxLength={12}
        />
      </>
    );
  }

  if (group) redirect("/");

  return (
    <>
      <PageTitle meta="2 / 2">누구와 함께할까요?</PageTitle>
      <SectionHeader no="01" title="초대 코드로 들어가기" />
      <OnboardingForm
        key="join"
        action={joinGroup}
        name="code"
        label="초대 코드"
        submit="들어가기"
        maxLength={20}
        placeholder="친구에게 받은 코드 10자리"
        inputClassName="font-mono uppercase placeholder:font-sans placeholder:normal-case"
      />
      <SectionHeader no="02" title="새 그룹 만들기" meta={`${defaultSeason()} 시즌`} />
      <OnboardingForm
        key="create"
        action={createGroup}
        name="name"
        label="그룹 이름"
        submit="만들기"
        maxLength={20}
        variant="secondary"
      />
    </>
  );
}
