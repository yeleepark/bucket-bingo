import styles from "./Masthead.module.css";

type Props = { left: string; right?: React.ReactNode };

/** 상단 메타 줄 (예: VOL. 001 · ISSUE NO. 01). 하단 이중선. */
export function Masthead({ left, right }: Props) {
  return (
    <div className={styles.mast}>
      <span>{left}</span>
      {right ? <span>{right}</span> : null}
    </div>
  );
}
