import techs from "@/data/techs.json";

export type Tech = {
  id: number;
  category: string;
  name: string;
  description: string;
  url: string;
};

const MS_PER_DAY = 86_400_000;

/** 1970-01-01 から数えて何日目か（端末のローカル日付で計算）。 */
export function getDayNumber(date: Date): number {
  const utcMidnight = Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  return Math.floor(utcMidnight / MS_PER_DAY);
}

/** 日付に応じて techs.json から 1 件を順番に選ぶ。同じ日なら同じ結果。 */
export function getTodayTech(date: Date = new Date()): Tech | null {
  const list: Tech[] = techs;
  if (list.length === 0) {
    return null;
  }
  const index = getDayNumber(date) % list.length;
  return list[index];
}

/** 過去一覧の 1 行分（その日の日付と、その日におすすめされた技術）。 */
export type PastTech = {
  date: Date;
  tech: Tech;
};

/** 今日から days 日前までの「日付ごとのおすすめ」を、新しい日付順に返す。 */
export function getPastTechs(days: number = 30, today: Date = new Date()): PastTech[] {
  const result: PastTech[] = [];
  for (let i = 0; i < days; i++) {
    // 日にちから i を引く（月またぎ・年またぎは Date が自動で調整してくれる）
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    const tech = getTodayTech(date);
    if (tech) {
      result.push({ date, tech });
    }
  }
  return result;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

/** 日付を「12/17（水）」の形の文字列にする。 */
export function formatDate(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = WEEKDAYS[date.getDay()];
  return `${month}/${day}（${weekday}）`;
}

/** id で techs.json から 1 件を探す。見つからなければ null。 */
export function findTechById(id: number): Tech | null {
  const list: Tech[] = techs;
  return list.find((tech) => tech.id === id) ?? null;
}
