type Props = { children: React.ReactNode; tilt?: number; className?: string };

/** 이중 테두리 도장. 살짝 기울인다(기본 -6deg). */
export function Stamp({ children, tilt = -6, className = "" }: Props) {
  return (
    <span
      className={`inline-block border-2 border-double border-ink bg-paper px-2 py-[3px] text-[12px] font-extrabold tracking-[0.04em] text-ink ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {children}
    </span>
  );
}
