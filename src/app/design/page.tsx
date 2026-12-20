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
import styles from "./page.module.css";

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
      <main className={styles.main}>
        <h1 className={styles.title}>컴포넌트</h1>

        <SectionHeader no="01" title="버튼" meta="Button" />
        <div className={styles.row}>
          <Button>인정</Button>
          <Button variant="secondary">다시 해줘</Button>
          <Button href="/board" size="sm">링크 버튼</Button>
        </div>

        <SectionHeader no="02" title="카드 · 도장 · 사진" meta="Card / Stamp / PhotoSlot" />
        <div className={styles.row}>
          <Card className={styles.card}>
            <Stamp>승인 대기</Stamp>
            <p className={styles.p}>한라산 백록담까지 오르기</p>
            <PhotoSlot />
          </Card>
        </div>

        <SectionHeader no="03" title="빙고판" meta="BingoGrid" />
        <div className={styles.grid}>
          <BingoGrid cells={cells} selected={67} />
        </div>
      </main>
    </>
  );
}
