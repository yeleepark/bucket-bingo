/* eslint-disable @next/next/no-img-element */
import styles from "./PhotoSlot.module.css";

type Props = {
  src?: string;
  alt?: string;
  label?: string;
  height?: number | string;
  className?: string;
};

/** 사진 슬롯. 이미지가 없으면 도트 질감의 빈 슬롯. */
export function PhotoSlot({ src, alt = "", label = "인증 사진", height = 84, className }: Props) {
  const cls = [styles.photo, className].filter(Boolean).join(" ");
  if (src) {
    return (
      <div className={cls} style={{ height }}>
        <img src={src} alt={alt} className={styles.img} />
      </div>
    );
  }
  return (
    <div className={`${cls} ${styles.empty}`} style={{ height }}>
      <span>{label}</span>
      <span className={styles.meta}>PHOTO</span>
    </div>
  );
}
