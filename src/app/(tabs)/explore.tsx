import { Link } from 'expo-router';
import { FlatList, Platform, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatDate, getPastTechs, type PastTech } from '@/utils/daily-tech';

// 何日前までさかのぼって表示するか
const HISTORY_DAYS = 30;

export default function HistoryScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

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

  const pastTechs = getPastTechs(HISTORY_DAYS);

  return (
    // FlatList：見えている行だけを描画する、たくさんの行向けのリスト
    <FlatList
      style={[styles.list, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
      data={pastTechs}
      // 各行を区別するためのキー（日付は 1 日 1 行なので重複しない）
      keyExtractor={(item) => item.date.toDateString()}
      ListHeaderComponent={
        <ThemedView style={styles.header}>
          <ThemedText type="subtitle">過去一覧</ThemedText>
        </ThemedView>
      }
      renderItem={({ item }) => <HistoryRow item={item} />}
    />
  );
}

/** 一覧の 1 行。タップすると詳細画面へ移動する。 */
function HistoryRow({ item }: { item: PastTech }) {
  return (
    <Link
      href={{ pathname: '/tech/[id]', params: { id: String(item.tech.id) } }}
      asChild>
      <Pressable style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="backgroundElement" style={styles.row}>
          <ThemedText type="small" themeColor="textSecondary">
            {formatDate(item.date)}・{item.tech.category}
          </ThemedText>
          <ThemedText type="smallBold">{item.tech.name}</ThemedText>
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
  pressed: {
    opacity: 0.7,
  },
  row: {
    gap: Spacing.one,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
});
