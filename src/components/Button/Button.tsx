import Link from "next/link";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary";

type CommonProps = {
  variant?: Variant;
  size?: "md" | "sm";
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined };

type LinkProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string };

/** 기본=ink 배경, 보조=페이퍼 + 1.5px 테두리. href가 있으면 링크로 렌더. */
export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const cls = [styles.btn, styles[variant], size === "sm" ? styles.sm : "", className]
    .filter(Boolean)
    .join(" ");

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
