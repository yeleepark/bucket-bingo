"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

const ITEMS = [
  {
    href: "/",
    label: "홈",
    icon: <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  },
  {
    href: "/board",
    label: "내 빙고",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </>
    ),
  },
  {
    href: "/write",
    label: "100개",
    icon: <path d="M4 20h4L19 9l-4-4L4 16z" />,
  },
] as const;

/** ≤767: 하단 탭 3개 / ≥768: 상단 메뉴(로고 + 링크). CSS 미디어쿼리로 전환. */
export function Nav() {
  const pathname = usePathname();
  const isOn = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className={styles.nav} aria-label="주요 메뉴">
      <Link href="/" className={styles.logo} aria-label="백빙고 홈">
        백빙고
      </Link>
      {ITEMS.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          className={`${styles.item} ${isOn(it.href) ? styles.on : ""}`}
          aria-current={isOn(it.href) ? "page" : undefined}
        >
          <svg
            className={styles.icon}
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
            strokeLinejoin="miter"
            aria-hidden="true"
          >
            {it.icon}
          </svg>
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
