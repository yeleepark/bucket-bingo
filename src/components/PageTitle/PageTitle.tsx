type Props = { meta: string; children: React.ReactNode };

/** 화면 제목. 위에 작은 메타 표기가 붙는다. */
export function PageTitle({ meta, children }: Props) {
  return (
    <div className="mx-5">
      <p className="meta text-ink-3">{meta}</p>
      <h1 className="text-[32px] leading-[1.15] font-semibold tracking-[-0.03em]">{children}</h1>
    </div>
  );
}
