/** 연말(10~12월)에는 다음 해, 그 외에는 올해 시즌. 한국 시간 기준. */
export function defaultSeason(now: Date = new Date()): number {
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return kst.getUTCFullYear() + (kst.getUTCMonth() >= 9 ? 1 : 0);
}
