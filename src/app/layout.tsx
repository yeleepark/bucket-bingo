import type { Metadata, Viewport } from "next";
import { Gasoek_One, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const gasoek = Gasoek_One({
  weight: "400",
  variable: "--font-gasoek",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
});

const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  weight: "45 920",
  variable: "--font-pretendard",
  display: "swap",
});

export const metadata: Metadata = {
  title: "백빙고",
  description: "친구들과 1년 동안 하는 100칸 빙고",
};

export const viewport: Viewport = {
  themeColor: "#ECE9E0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${gasoek.variable} ${plexMono.variable} ${pretendard.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
