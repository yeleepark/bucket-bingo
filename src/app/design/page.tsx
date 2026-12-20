import {
  BingoGrid,
  Button,
  Card,
  Masthead,
  Nav,
  PhotoSlot,
  SectionHeader,
  Stamp,
  type BingoCell,
} from "@/components";

export const metadata = { title: "컴포넌트 미리보기 · 백빙고" };

const DONE = new Set([1, 2, 12, 23, 34, 45, 31]);
const PENDING = new Set([56, 18]);
const cells: BingoCell[] = Array.from({ length: 100 }, (_, i) => {
  const n = i + 1;
  return { n, status: DONE.has(n) ? "done" : PENDING.has(n) ? "pending" : "empty" };
});

/** 공용 컴포넌트 확인용 페이지(개발 전용 미리보기). */
export default function DesignPreview() {
  return (
    <>
      <Masthead left="VOL. 001 · COMPONENTS" right="P.00" />
      <Nav />
      <main className="mx-auto flex max-w-page flex-col gap-4 pt-[18px] pb-24 md:pb-8">
        <h1 className="mx-5 text-[32px] font-semibold tracking-[-0.03em]">컴포넌트</h1>

        <SectionHeader no="01" title="버튼" meta="Button" />
        <div className="mx-5 flex flex-wrap gap-2.5">
          <Button>인정</Button>
          <Button variant="secondary">다시 해줘</Button>
          <Button href="/board" size="sm">링크 버튼</Button>
        </div>

        <SectionHeader no="02" title="카드 · 도장 · 사진" meta="Card / Stamp / PhotoSlot" />
        <div className="mx-5 flex flex-wrap gap-2.5">
          <Card className="w-full max-w-[360px]">
            <Stamp>승인 대기</Stamp>
            <p className="my-2 text-[18px] font-extrabold">한라산 백록담까지 오르기</p>
            <PhotoSlot />
          </Card>
        </div>

        <SectionHeader no="03" title="빙고판" meta="BingoGrid" />
        <div className="mx-5 max-w-[560px]">
          <BingoGrid cells={cells} selected={67} />
        </div>
      </main>
    </>
  );
}
