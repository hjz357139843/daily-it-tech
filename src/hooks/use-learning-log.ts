import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { calcStreak, toDateKey } from '@/utils/streak';

// AsyncStorage に保存するときのキー（保存箱の名前）
const STORAGE_KEY = 'learning-log';

/** 学習記録の 1 件分（読んだ日のローカル日付と、技術の id）。 */
type LearningRecord = {
  date: string;
  techId: number;
};

/** 保存データの 1 件が正しい形かどうかを調べる。 */
function isLearningRecord(value: unknown): value is LearningRecord {
  return (
    typeof value === 'object' &&
    value !== null &&
    'date' in value &&
    typeof value.date === 'string' &&
    'techId' in value &&
    typeof value.techId === 'number'
  );
}

/** 保存されている学習記録を読み込む。壊れたデータなら空配列、読み込み自体の失敗は例外になる。 */
async function loadRecords(): Promise<LearningRecord[]> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  if (json === null) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.filter(isLearningRecord) : [];
  } catch {
    return [];
  }
}

/** 学習記録の読み込み・追加と、連続学習日数の計算をまとめたカスタムフック。 */
export function useLearningLog() {
  const [records, setRecords] = useState<LearningRecord[]>([]);

  // 画面が表示されるたびに読み直す（詳細画面で記録して戻ってきたときも最新になる）
  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadRecords()
        .then((loaded) => {
          // 読み込み中に画面を離れていたら反映しない
          if (active) {
            setRecords(loaded);
          }
        })
        .catch(() => {
          // 読み込みに失敗してもアプリは落とさない（画面上の状態はそのまま）
        });
      return () => {
        active = false;
      };
    }, []),
  );

  const today = new Date();
  const todayKey = toDateKey(today);
  const streak = calcStreak(
    records.map((record) => record.date),
    today,
  );
  const hasReadToday = records.some((record) => record.date === todayKey);

  /** その技術を今日すでに読んだかどうか。 */
  const isReadToday = (techId: number) =>
    records.some((record) => record.date === todayKey && record.techId === techId);

  /** 今日読んだ技術として記録する。同じ日の同じ技術は 1 回だけ記録する。 */
  const markAsRead = useCallback(async (techId: number) => {
    const date = toDateKey(new Date());
    try {
      // 過去の記録を消さないように、保存の直前に最新の記録を読み直して追記する
      const latest = await loadRecords();
      const exists = latest.some((record) => record.date === date && record.techId === techId);
      const next = exists ? latest : [...latest, { date, techId }];
      if (!exists) {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
      setRecords(next);
    } catch {
      // 保存に失敗したら「読んだ」表示にしない（もう一度押せるようにする）
    }
  }, []);

  return { streak, hasReadToday, isReadToday, markAsRead };
}
