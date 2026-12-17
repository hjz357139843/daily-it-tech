import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

// AsyncStorage に保存するときのキー（保存箱の名前）
const STORAGE_KEY = 'favorites';

/** 保存されているお気に入りの id 一覧を読み込む。失敗・壊れたデータなら空配列。 */
async function loadFavoriteIds(): Promise<number[]> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (json === null) {
      return [];
    }
    // 文字列 "[1,3]" を配列 [1, 3] に戻す
    const parsed: unknown = JSON.parse(json);
    if (Array.isArray(parsed)) {
      return parsed.filter((value): value is number => typeof value === 'number');
    }
    return [];
  } catch {
    return [];
  }
}

/** お気に入りの id 一覧を保存する。 */
async function saveFavoriteIds(ids: number[]): Promise<void> {
  try {
    // 配列 [1, 3] を文字列 "[1,3]" にして保存する
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // 保存に失敗してもアプリは落とさない（画面上の状態はそのまま）
  }
}

/** お気に入りの読み込み・追加・削除をまとめたカスタムフック。 */
export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  // 画面が表示されるたびに読み直す（詳細画面で変えて戻ってきたときも最新になる）
  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadFavoriteIds().then((ids) => {
        // 読み込み中に画面を離れていたら反映しない
        if (active) {
          setFavoriteIds(ids);
        }
      });
      return () => {
        active = false;
      };
    }, []),
  );

  const isFavorite = useCallback((id: number) => favoriteIds.includes(id), [favoriteIds]);

  /** お気に入りならはずし、そうでなければ追加する。 */
  const toggleFavorite = useCallback(
    async (id: number) => {
      const next = favoriteIds.includes(id)
        ? favoriteIds.filter((favoriteId) => favoriteId !== id)
        : [...favoriteIds, id];
      setFavoriteIds(next);
      await saveFavoriteIds(next);
    },
    [favoriteIds],
  );

  return { favoriteIds, isFavorite, toggleFavorite };
}
