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

/** id で techs.json から 1 件を探す。見つからなければ null。 */
export function findTechById(id: number): Tech | null {
  const list: Tech[] = techs;
  return list.find((tech) => tech.id === id) ?? null;
}
