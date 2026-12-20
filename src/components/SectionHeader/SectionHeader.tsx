import styles from "./SectionHeader.module.css";

type Props = { no: string; title: string; meta?: string };

/** 섹션 구분: 상단 이중선 + 번호(01) + 제목 + 우측 메타. */
export function SectionHeader({ no, title, meta }: Props) {
  return (
    <div className={styles.sec}>
      <span className={styles.no}>{no}</span>
      <b className={styles.title}>{title}</b>
      {meta ? <span className={`${styles.no} ${styles.meta}`}>{meta}</span> : null}
    </div>
  );
}
