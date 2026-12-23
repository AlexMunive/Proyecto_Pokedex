import { QueryClientProvider } from "@tanstack/react-query";
import { NavigationContainer, Theme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";
import { useAppStore } from "./src/shared/store/useAppStore";
import { darkColors, lightColors, navigationFonts } from "./src/shared/theme/theme";
import { queryClient } from "./src/config/queryClient";
import { ToastProvider } from "./src/shared/toast/ToastProvider";

const App = () => {
  const isDark = useAppStore((state) => state.isDark);
  const colors = isDark ? darkColors : lightColors;
  const navigationTheme: Theme = {
    dark: isDark,
    colors: {
      primary: colors.accent,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.accent,
    },
    fonts: navigationFonts,
  };

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <ToastProvider>
          <NavigationContainer theme={navigationTheme}>
            <StatusBar style={isDark ? "light" : "dark"} />
            <AppNavigator />
          </NavigationContainer>
        </ToastProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
};

export default App;
