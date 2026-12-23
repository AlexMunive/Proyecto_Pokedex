import { useAppStore } from '../store/useAppStore';
import { darkColors, lightColors } from '../theme/theme';

export const useAppColors = () => {
  const isDark = useAppStore((state) => state.isDark);
  return isDark ? darkColors : lightColors;
};
