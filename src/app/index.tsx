import Constants from 'expo-constants';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';

/** Placeholder that proves the app installs and runs. Replaced once the design is ready. */
export default function HomeScreen() {
  const theme = useTheme();
  const version = Constants.expoConfig?.version ?? 'unknown';

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <SafeAreaView style={styles.content}>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.textPrimary }]}>
          Masroofy
        </Text>
        <Text style={[styles.arabicTitle, { color: theme.accent }]}>مصروفي</Text>
        <Text style={[styles.version, { color: theme.textSecondary }]}>Version {version}</Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16 },
  title: { fontSize: 34, fontWeight: '700' },
  arabicTitle: { fontSize: 28, lineHeight: 44, fontWeight: '600' },
  version: { fontSize: 15 },
});
