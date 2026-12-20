"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

/** ≤767: 하단 탭 3개 / ≥768: 상단 메뉴(로고 + 링크). md 브레이크포인트에서 전환. */
export function Nav() {
  const pathname = usePathname();
  const isOn = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 flex border-t-3 border-double border-ink bg-paper md:static md:mx-8 md:items-center md:gap-1.5 md:border-t-0 md:border-b md:border-solid md:py-3 lg:mx-10" aria-label="주요 메뉴">
      <Link
        href="/"
        className="mr-[22px] hidden font-display text-[30px] leading-none md:block"
        aria-label="백빙고 홈"
      >
        백빙고
      </Link>
      {ITEMS.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          className={`flex min-h-[58px] flex-1 flex-col items-center justify-center gap-0.5 pb-1.5 text-[12px] md:min-h-0 md:flex-none md:flex-row md:rounded-base md:px-3.5 md:py-2 md:text-[15px] ${
            isOn(it.href)
              ? "bg-ink font-extrabold text-paper"
              : "font-semibold text-ink-2 hover:bg-stone hover:text-ink"
          }`}
          aria-current={isOn(it.href) ? "page" : undefined}
        >
          <svg
            className="md:hidden"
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
