/** 日付を「2026-12-18」の形の文字列にする（端末のローカル日付で計算）。 */
export function toDateKey(date: Date): string {
  // toISOString() は UTC の日付になり、日本の朝 9 時までは前日になるため使わない
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 連続学習日数を数える。
 * 今日読んでいれば今日から、まだなら昨日からさかのぼる（今日読むまでは記録が途切れない）。
 */
export function calcStreak(dateKeys: string[], today: Date): number {
  // Set にすると、同じ日に何件読んでも 1 日として扱える
  const readDays = new Set(dateKeys);
  const start = readDays.has(toDateKey(today)) ? 0 : 1;

  let streak = 0;
  while (true) {
    // 月またぎ・年またぎは Date が自動で調整してくれる
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - start - streak,
    );
    if (!readDays.has(toDateKey(date))) {
      return streak;
    }
    streak++;
  }
}
