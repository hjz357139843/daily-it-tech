import * as Device from "expo-device";
import { Link } from "expo-router";
import { Platform, Pressable, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AnimatedIcon } from "@/components/animated-icon";
import { HintRow } from "@/components/hint-row";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { WebBadge } from "@/components/web-badge";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { useLearningLog } from "@/hooks/use-learning-log";
import { useTheme } from "@/hooks/use-theme";
import { getTodayTech } from "@/utils/daily-tech";

function getDevMenuHint() {
  if (Platform.OS === "web") {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === "android" ? "cmd+m (or ctrl+m)" : "cmd+d";
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { streak, hasReadToday } = useLearningLog();

  // NativeTabs insets the first ScrollView on iOS, and the bottom edge on Android.
  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    },
    web: {
      paddingTop: Spacing.six,
    },
  });

  const todayTech = getTodayTech();

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.title}>
            今日の{"\n"}IT&nbsp;技術
          </ThemedText>
        </ThemedView>

        {/* 学習記録：連続日数と、今日読んだかどうか */}
        <ThemedView type="backgroundElement" style={styles.streakCard}>
          <ThemedText type="smallBold">連続学習日数 📚{streak}日</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {hasReadToday
              ? "✅ 今日は読みました"
              : "📖 今日はまだ読んでいません"}
          </ThemedText>
        </ThemedView>

        {todayTech && (
          // カードをタップすると詳細画面へ移動する
          <Link
            href={{
              pathname: "/tech/[id]",
              params: { id: String(todayTech.id) },
            }}
            asChild
          >
            <Pressable
              style={({ pressed }) => [
                styles.cardPressable,
                pressed && styles.pressed,
              ]}
            >
              <ThemedView type="backgroundElement" style={styles.card}>
                <ThemedText type="small">{todayTech.category}</ThemedText>
                <ThemedText type="title">{todayTech.name}</ThemedText>
                <ThemedText>{todayTech.description}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  詳しく見る 👉
                </ThemedText>
              </ThemedView>
            </Pressable>
          </Link>
        )}

        <ThemedText type="code" style={styles.code}>
          get started
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title="Try editing"
            hint={<ThemedText type="code">src/app/index.tsx</ThemedText>}
          />
          <HintRow title="Dev tools" hint={getDevMenuHint()} />
          <HintRow
            title="Fresh start"
            hint={<ThemedText type="code">npm run reset-project</ThemedText>}
          />
        </ThemedView>

        {Platform.OS === "web" && <WebBadge />}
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
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.three,
    alignItems: "center",
    gap: Spacing.three,
  },
  heroSection: {
    alignItems: "center",
    paddingVertical: Spacing.six,
    gap: Spacing.four,
  },
  title: {
    textAlign: "center",
  },
  code: {
    textTransform: "uppercase",
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: "stretch",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  streakCard: {
    alignSelf: "stretch",
    alignItems: "center",
    gap: Spacing.one,
    padding: Spacing.three,
    borderRadius: Spacing.four,
  },
  cardPressable: {
    alignSelf: "stretch",
  },
  pressed: {
    opacity: 0.7,
  },
  card: {
    gap: Spacing.two,
    alignSelf: "stretch",
    padding: Spacing.four,
    borderRadius: Spacing.four,
  },
});
