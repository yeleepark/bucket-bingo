type Props = { left: string; right?: React.ReactNode };

/** 상단 메타 줄 (예: VOL. 001 · ISSUE NO. 01). 하단 이중선. */
export function Masthead({ left, right }: Props) {
  return (
    <div className="meta mx-5 flex items-center justify-between border-b-3 border-double border-ink pt-3.5 pb-2 text-ink-2 md:mx-8 lg:mx-10">
      <span>{left}</span>
      {right ? <span>{right}</span> : null}
    </div>
  );
}
