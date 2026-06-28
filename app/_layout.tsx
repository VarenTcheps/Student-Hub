import { useEffect, useState, useMemo } from 'react';
import { StatusBar, useColorScheme, Appearance } from 'react-native';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeContext } from '../hooks/useTheme';
import { Colors, ColorScheme } from '../constants/colors';
import { useBookmarkStore } from '../store';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
    },
  },
});

export default function RootLayout() {
  const systemScheme = useColorScheme() as ColorScheme;
  const [scheme, setScheme] = useState<ColorScheme>(systemScheme || 'light');
  const loadBookmarks = useBookmarkStore(s => s.loadBookmarks);

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setScheme(colorScheme || 'light');
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const theme = useMemo(() => ({
    colors: Colors[scheme],
    scheme,
    isDark: scheme === 'dark',
  }), [scheme]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <ThemeContext.Provider value={theme}>
          <StatusBar
            barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
            backgroundColor="transparent"
            translucent
          />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="job/[id]" options={{ presentation: 'card', animation: 'slide_from_right' }} />
            <Stack.Screen name="student/[id]" options={{ presentation: 'card', animation: 'slide_from_right' }} />
            <Stack.Screen name="company/[id]" options={{ presentation: 'card', animation: 'slide_from_right' }} />
            <Stack.Screen name="chat/[id]" options={{ presentation: 'card', animation: 'slide_from_right' }} />
            <Stack.Screen name="notifications" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
            <Stack.Screen name="saved-jobs" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
          </Stack>
        </ThemeContext.Provider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
