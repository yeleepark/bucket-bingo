type Props = { no: string; title: string; meta?: string };

/** 섹션 구분: 상단 이중선 + 번호(01) + 제목 + 우측 메타. */
export function SectionHeader({ no, title, meta }: Props) {
  return (
    <div className="mx-5 flex items-baseline gap-2 border-t-3 border-double border-ink pt-3">
      <span className="meta text-ink-3">{no}</span>
      <b className="text-[19px] font-extrabold tracking-[-0.01em]">{title}</b>
      {meta ? <span className="meta ml-auto text-ink-3">{meta}</span> : null}
    </div>
  );
}
