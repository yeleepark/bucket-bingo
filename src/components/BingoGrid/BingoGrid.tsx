"use client";

import styles from "./BingoGrid.module.css";

export type CellStatus = "empty" | "pending" | "done";

export type BingoCell = { n: number; status: CellStatus };

type Props = {
  /** 1~100번 칸. 길이 100이어야 한다(빙고판은 항상 10×10). */
  cells: BingoCell[];
  selected?: number;
  onSelect?: (n: number) => void;
};

const STATUS_LABEL: Record<CellStatus, string> = {
  empty: "비어 있음",
  pending: "승인 대기",
  done: "달성",
};

/** 10×10 빙고판. 빈 칸=스톤+도트, 달성=ink 채움, 승인 대기=점선, 선택=2px 테두리. */
export function BingoGrid({ cells, selected, onSelect }: Props) {
  return (
    <div className={styles.frame}>
      <div className={styles.meta}>
        <span>FRAME 001–100</span>
        <span>10 × 10</span>
      </div>
      <div className={styles.grid}>
        {cells.map(({ n, status }) => {
          const cls = [
            styles.cell,
            styles[status],
            n === selected ? styles.selected : "",
          ]
            .filter(Boolean)
            .join(" ");
          const label = `${n}번 칸, ${STATUS_LABEL[status]}`;
          return onSelect ? (
            <button
              key={n}
              type="button"
              className={cls}
              aria-label={label}
              aria-pressed={n === selected}
              onClick={() => onSelect(n)}
            >
              {n}
            </button>
          ) : (
            <div key={n} className={cls} role="img" aria-label={label}>
              {n}
            </div>
          );
        })}
      </div>
    </div>
  );
}
