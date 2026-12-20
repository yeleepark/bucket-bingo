"use client";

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

const CELL =
  "flex aspect-square items-center justify-center rounded-base font-mono text-[11px] font-semibold md:text-[13px]";

const STATUS_STYLE: Record<CellStatus, string> = {
  empty: "halftone-4 border border-khaki text-ink-2",
  pending: "border-[1.5px] border-dashed border-ink bg-paper text-ink",
  done: "border border-ink bg-ink text-paper",
};

const SELECTED_STYLE = "border-2 border-ink bg-paper text-ink";

/** 10×10 빙고판. 빈 칸=스톤+도트, 달성=ink 채움, 승인 대기=점선, 선택=2px 테두리. */
export function BingoGrid({ cells, selected, onSelect }: Props) {
  return (
    <div className="border-2 border-ink bg-paper px-2 pt-1.5 pb-2 md:px-2.5 md:pt-2 md:pb-2.5">
      <div className="meta flex justify-between pb-[5px] text-[10px] text-ink-2">
        <span>FRAME 001–100</span>
        <span>10 × 10</span>
      </div>
      <div className="grid grid-cols-10 gap-[3px] md:gap-1">
        {cells.map(({ n, status }) => {
          const cls = `${CELL} ${n === selected ? SELECTED_STYLE : STATUS_STYLE[status]}`;
          const label = `${n}번 칸, ${STATUS_LABEL[status]}`;
          return onSelect ? (
            <button
              key={n}
              type="button"
              className={`${cls} cursor-pointer`}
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
