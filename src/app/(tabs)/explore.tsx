import { Link } from 'expo-router';
import { useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useFavorites } from '@/hooks/use-favorites';
import { useTheme } from '@/hooks/use-theme';
import { findTechById, formatDate, getPastTechs, type Tech } from '@/utils/daily-tech';

// 何日前までさかのぼって表示するか
const HISTORY_DAYS = 30;

// 一覧の表示モード（すべて / お気に入り）
type Filter = 'all' | 'favorites';

// 一覧の 1 行に表示する内容（お気に入り表示では日付なし）
type Row = {
  key: string;
  dateLabel: string | null;
  tech: Tech;
};

export default function HistoryScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();
  // useState：今どちらのモードを選んでいるかを覚えておく
  const [filter, setFilter] = useState<Filter>('all');
  const { favoriteIds, isFavorite } = useFavorites();

  // Android と Web では余白を自分で付ける（iOS は contentInset で付く）
  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  // モードに応じて表示する行を作る
  const rows: Row[] =
    filter === 'all'
      ? // すべて：日付ごとのおすすめ（同じ技術が何度も出ることがある）
        getPastTechs(HISTORY_DAYS).map(({ date, tech }) => ({
          key: date.toDateString(),
          dateLabel: formatDate(date),
          tech,
        }))
      : // お気に入り：技術ごとに 1 行（データから消えた id は除く）
        favoriteIds
          .map((id) => findTechById(id))
          .filter((tech): tech is Tech => tech !== null)
          .map((tech) => ({ key: String(tech.id), dateLabel: null, tech }));

  return (
    // FlatList：見えている行だけを描画する、たくさんの行向けのリスト
    <FlatList
      style={[styles.list, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
      data={rows}
      // 各行を区別するためのキー
      keyExtractor={(item) => item.key}
      ListHeaderComponent={
        <ThemedView style={styles.header}>
          <ThemedText type="subtitle">過去一覧</ThemedText>
          <ThemedView style={styles.filterRow}>
            <FilterButton label="すべて" selected={filter === 'all'} onPress={() => setFilter('all')} />
            <FilterButton
              label="後で学ぶ"
              selected={filter === 'favorites'}
              onPress={() => setFilter('favorites')}
            />
          </ThemedView>
        </ThemedView>
      }
      // 行が 0 件のときに表示する内容
      ListEmptyComponent={
        <ThemedText style={styles.emptyText} themeColor="textSecondary">
          まだ「後で学ぶ」に追加した技術がありません。{'\n'}詳細画面の ♡ を押すと追加できます。
        </ThemedText>
      }
      renderItem={({ item }) => <HistoryRow row={item} favorite={isFavorite(item.tech.id)} />}
    />
  );
}

/** 「すべて / 後で学ぶ」の切り替えボタン。 */
function FilterButton({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      <ThemedView
        type={selected ? 'backgroundSelected' : 'backgroundElement'}
        style={styles.filterButton}>
        <ThemedText type="small" themeColor={selected ? 'text' : 'textSecondary'}>
          {label}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

/** 一覧の 1 行。タップすると詳細画面へ移動する。 */
function HistoryRow({ row, favorite }: { row: Row; favorite: boolean }) {
  return (
    <Link href={{ pathname: '/tech/[id]', params: { id: String(row.tech.id) } }} asChild>
      <Pressable style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="backgroundElement" style={styles.row}>
          <ThemedText type="small" themeColor="textSecondary">
            {row.dateLabel ? `${row.dateLabel}・${row.tech.category}` : row.tech.category}
          </ThemedText>
          <ThemedText type="smallBold">
            {row.tech.name}
            {favorite && ' ♥'}
          </ThemedText>
        </ThemedView>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  contentContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.four,
    gap: Spacing.three,
  },
  filterRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  filterButton: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
  row: {
    gap: Spacing.one,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  emptyText: {
    textAlign: 'center',
    paddingVertical: Spacing.four,
  },
});
