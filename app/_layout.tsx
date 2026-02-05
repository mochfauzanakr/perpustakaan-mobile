import { DefaultTheme as NavigationDefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { MD3LightTheme, Provider as PaperProvider, adaptNavigationTheme } from 'react-native-paper';
import "../global.css"

export const unstable_settings = {
  anchor: '(tabs)',
};

const { LightTheme: PaperNavigationLight } = adaptNavigationTheme({
  reactNavigationLight: NavigationDefaultTheme,
  reactNavigationDark: NavigationDefaultTheme,
});

const blueTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,

    primary: "#2563EB",         // warna outline, cursor, ripple
    primaryContainer: "#DBEAFE", // highlight biru muda (opsional)
    onPrimary: "#FFFFFF",

    secondary: "#3B82F6",
    secondaryContainer: "#EFF6FF",

    // Neutral support
    background: "#F9FAFB",
    surface: "#FFFFFF",
    onSurface: "#111827",

    outline: "#93C5FD",         // border disabled
  },
};

export default function RootLayout() {
  const paperTheme = blueTheme;
  const navigationTheme = {
    ...PaperNavigationLight,
    colors: {
      ...PaperNavigationLight.colors,
      primary: paperTheme.colors.primary,
      background: paperTheme.colors.surface,
      card: paperTheme.colors.surface,
      text: paperTheme.colors.onSurface,
      border: paperTheme.colors.outline,
    },
  };

  return (
    <PaperProvider theme={paperTheme}>
      <ThemeProvider value={navigationTheme}>
        <Stack>
          <Stack.Screen name="register" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="user" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="dark" />
      </ThemeProvider>
    </PaperProvider>
  );
}
