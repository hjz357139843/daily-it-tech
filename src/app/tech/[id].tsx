import { Link, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet } from "react-native";

import { ExternalLink } from "@/components/external-link";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { useFavorites } from "@/hooks/use-favorites";
import { useLearningLog } from "@/hooks/use-learning-log";
import { useTheme } from "@/hooks/use-theme";
import { findTechById } from "@/utils/daily-tech";

export default function TechDetailScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isReadToday, markAsRead } = useLearningLog();

  // URL の id は文字列なので数値に変換する（数字でなければ NaN になり、見つからない扱い）
  const tech = findTechById(Number(id));
  const alreadyRead = tech !== null && isReadToday(tech.id);

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <ThemedView style={styles.container}>
        {tech ? (
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="small">{tech.category}</ThemedText>
            <ThemedText type="title">{tech.name}</ThemedText>
            {/* 「後で学ぶ」ボタン（中身はお気に入り機能）：押すたびに ♡ と ♥ が切り替わる */}
            <Pressable
              onPress={() => toggleFavorite(tech.id)}
              style={({ pressed }) => [
                styles.favoritePressable,
                pressed && styles.pressed,
              ]}
            >
              <ThemedView
                type="backgroundSelected"
                style={styles.favoriteButton}
              >
                <ThemedText type="small">
                  {isFavorite(tech.id) ? "♥ 後で学ぶに追加済み" : "♡ 後で学ぶ"}
                </ThemedText>
              </ThemedView>
            </Pressable>
            <ThemedText>{tech.description}</ThemedText>
            {/* 出典はブラウザで開く（ネイティブではアプリ内ブラウザ） */}
            <ThemedText type="small" themeColor="textSecondary">
              出典
            </ThemedText>
            <ExternalLink href={tech.url as `https://${string}`}>
              <ThemedText type="link">{tech.url}</ThemedText>
            </ExternalLink>
            {/* 「読んだ！」ボタン：学習記録に追加する（同じ技術は 1 日 1 回だけ） */}
            <Pressable
              onPress={() => markAsRead(tech.id)}
              disabled={alreadyRead}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.readPressable,
                pressed && styles.pressed,
              ]}
            >
              <ThemedView type="backgroundSelected" style={styles.readButton}>
                <ThemedText type="smallBold">
                  {alreadyRead ? "✅ 今日読んだ" : "読んだ！"}
                </ThemedText>
              </ThemedView>
            </Pressable>
          </ThemedView>
        ) : (
          // id が存在しない・不正な場合は落とさずにメッセージを表示する
          <ThemedText style={styles.notFound}>
            指定された技術が見つかりませんでした。
          </ThemedText>
        )}

        {/* 履歴がなくても（URL 直接アクセスなど）ホームに戻れるようにする */}
        <Link href="/" dismissTo asChild>
          <Pressable style={({ pressed }) => pressed && styles.pressed}>
            <ThemedView type="backgroundElement" style={styles.backButton}>
              <ThemedText type="small">← ホームに戻る</ThemedText>
            </ThemedView>
          </Pressable>
        </Link>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    alignItems: "center",
  },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    padding: Spacing.four,
    alignItems: "center",
    gap: Spacing.four,
  },
  card: {
    gap: Spacing.two,
    alignSelf: "stretch",
    padding: Spacing.four,
    borderRadius: Spacing.four,
  },
  notFound: {
    textAlign: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  favoritePressable: {
    alignSelf: "flex-start",
  },
  favoriteButton: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  readPressable: {
    alignSelf: "stretch",
    marginTop: Spacing.two,
  },
  readButton: {
    alignItems: "center",
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  backButton: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.three,
  },
});
