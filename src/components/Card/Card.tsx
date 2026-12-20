import styles from "./Card.module.css";

type Props = React.HTMLAttributes<HTMLElement> & { as?: "div" | "section" | "article" };

/** 2px 차콜 테두리의 평면 카드. */
export function Card({ as: Tag = "div", className, ...rest }: Props) {
  return <Tag {...rest} className={[styles.card, className].filter(Boolean).join(" ")} />;
}
