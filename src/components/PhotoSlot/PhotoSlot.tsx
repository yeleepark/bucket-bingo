/* eslint-disable @next/next/no-img-element */
type Props = {
  src?: string;
  alt?: string;
  label?: string;
  height?: number | string;
  className?: string;
};

/** 사진 슬롯. 이미지가 없으면 도트 질감의 빈 슬롯. */
export function PhotoSlot({
  src,
  alt = "",
  label = "인증 사진",
  height = 84,
  className = "",
}: Props) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-1 overflow-hidden rounded-base border-[1.5px] border-dashed border-ink text-[14px] font-bold text-ink ${src ? "" : "halftone-5"} ${className}`}
      style={{ height }}
    >
      {src ? (
        <img src={src} alt={alt} className="size-full object-cover" />
      ) : (
        <>
          <span>{label}</span>
          <span className="meta text-[10px] font-medium text-ink-2">PHOTO</span>
        </>
      )}
    </div>
  );
}
