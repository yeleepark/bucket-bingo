import { Suspense } from "react";
import { Button, Card, CopyButton, Masthead, Nav, PageTitle, SectionHeader } from "@/components";
import { getMembers, requireMember } from "@/lib/viewer";
import { signOut } from "./auth/actions";

export default function Home() {
  return (
    <>
      <Masthead left="VOL. 001 · ISSUE NO. 01" right="P.01" />
      <Nav />
      <main className="mx-auto flex max-w-page flex-col gap-5 pt-[18px] pb-24 md:px-3 md:pb-8 lg:px-5">
        <Suspense fallback={<p className="mx-5 text-ink-3">불러오는 중</p>}>
          <GroupHome />
        </Suspense>
      </main>
    </>
  );
}

async function GroupHome() {
  const { id, group } = await requireMember();
  const members = await getMembers(group.id);

  return (
    <>
      <PageTitle meta={`${group.season} 시즌`}>{group.name}</PageTitle>

      <SectionHeader no="01" title="함께하는 친구" meta={`${members.length}명`} />
      <ul className="mx-5 border-t border-ink">
        {members.map((m) => (
          <li key={m.id} className="flex justify-between border-b border-ink py-2.5 font-bold">
            {m.nickname}
            {m.id === id ? <span className="meta font-normal text-ink-3">나</span> : null}
          </li>
        ))}
      </ul>

      <SectionHeader no="02" title="친구 초대" />
      <Card className="mx-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-[13px] text-ink-2">초대 코드</p>
          <p className="font-mono text-[20px] font-semibold">{group.inviteCode}</p>
        </div>
        <CopyButton text={group.inviteCode} label="코드 복사" />
      </Card>

      <form action={signOut} className="mx-5">
        <Button type="submit" variant="secondary" size="sm">
          로그아웃
        </Button>
      </form>
    </>
  );
}
