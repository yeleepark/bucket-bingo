import styles from "./Stamp.module.css";

type Props = { children: React.ReactNode; tilt?: number; className?: string };

/** 이중 테두리 도장. 살짝 기울인다(기본 -6deg). */
export function Stamp({ children, tilt = -6, className }: Props) {
  return (
    <span
      className={[styles.stamp, className].filter(Boolean).join(" ")}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {children}
    </span>
  );
}
