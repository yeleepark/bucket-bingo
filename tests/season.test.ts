import { expect, test } from "vitest";
import { defaultSeason } from "@/lib/season";

test.each([
  ["2026-12-20T00:00:00Z", 2027],
  ["2027-03-01T00:00:00Z", 2027],
  ["2027-09-30T14:59:59Z", 2027], // KST 9월 30일 23:59
  ["2027-09-30T15:00:00Z", 2028], // KST 10월 1일 00:00
  ["2026-12-31T15:00:00Z", 2027], // KST 1월 1일 00:00
])("%s → %i 시즌", (iso, season) => {
  expect(defaultSeason(new Date(iso))).toBe(season);
});
