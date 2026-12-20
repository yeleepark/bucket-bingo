import Link from "next/link";

type Variant = "primary" | "secondary";
type Size = "md" | "sm";

const BASE =
  "flex cursor-pointer items-center justify-center rounded-base border-ink px-[18px] font-extrabold transition-colors duration-120 ease-retro disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

const VARIANT: Record<Variant, string> = {
  primary: "border-2 bg-ink text-paper hover:bg-ink-2 active:bg-ink-2",
  secondary: "border-[1.5px] bg-paper text-ink hover:bg-stone",
};

const SIZE: Record<Size, string> = {
  md: "min-h-12 text-[16px]",
  sm: "min-h-10 text-[14px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined };

type LinkProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string };

/** 기본=ink 배경, 보조=페이퍼 + 1.5px 테두리. href가 있으면 링크로 렌더. */
export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", className = "", children, ...rest } = props;
  const cls = `${BASE} ${VARIANT[variant]} ${SIZE[size]} ${className}`;

  if ("href" in rest && rest.href !== undefined) {
    return (
      <Link {...(rest as Omit<LinkProps, keyof CommonProps>)} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" {...(rest as Omit<ButtonProps, keyof CommonProps>)} className={cls}>
      {children}
    </button>
  );
}
