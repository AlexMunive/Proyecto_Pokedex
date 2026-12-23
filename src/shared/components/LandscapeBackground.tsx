import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";

import { useAppStore } from "../store/useAppStore";
import { landscapeBackgroundStyles } from "../styles/landscapeBackgroundStyles";
import { typeColors } from "../theme/theme";

const LandscapeBackground = () => {
  const isDark = useAppStore((state) => state.isDark);

  return (
    <View pointerEvents="none" style={landscapeBackgroundStyles.background}>
      <LinearGradient
        colors={
          isDark
            ? [
                typeColors.landscapeDarkSkyTop,
                typeColors.landscapeDarkSkyUpper,
                typeColors.landscapeDarkSkyMiddle,
                typeColors.landscapeDarkSkyLower,
                typeColors.landscapeDarkSkyHorizon,
                typeColors.landscapeDarkSkyBottom,
              ]
            : [
                typeColors.landscapeLightSkyTop,
                typeColors.landscapeLightSkyUpper,
                typeColors.landscapeLightSkyMiddle,
                typeColors.landscapeLightSkyLower,
                typeColors.landscapeLightSkyHorizon,
                typeColors.landscapeLightSkyBottom,
              ]
        }
        locations={[0, 0.12, 0.24, 0.36, 0.48, 0.6]}
        style={landscapeBackgroundStyles.background}
      />
      <View
        style={[
          landscapeBackgroundStyles.hill,
          landscapeBackgroundStyles.distantLeft,
          { backgroundColor: isDark ? typeColors.landscapeDarkDistantHills : typeColors.landscapeLightDistantHills },
        ]}
      />
      <View
        style={[
          landscapeBackgroundStyles.hill,
          landscapeBackgroundStyles.distantRight,
          { backgroundColor: isDark ? typeColors.landscapeDarkDistantHills : typeColors.landscapeLightDistantHills },
        ]}
      />
      <View
        style={[
          landscapeBackgroundStyles.hill,
          landscapeBackgroundStyles.middleLeft,
          { backgroundColor: isDark ? typeColors.landscapeDarkMiddleHills : typeColors.landscapeLightMiddleHills },
        ]}
      />
      <View
        style={[
          landscapeBackgroundStyles.hill,
          landscapeBackgroundStyles.middleRight,
          { backgroundColor: isDark ? typeColors.landscapeDarkMiddleHills : typeColors.landscapeLightMiddleHills },
        ]}
      />
      <View
        style={[
          landscapeBackgroundStyles.hill,
          landscapeBackgroundStyles.warm,
          { backgroundColor: isDark ? typeColors.landscapeDarkWarmHills : typeColors.landscapeLightWarmHills },
        ]}
      />
      <View
        style={[
          landscapeBackgroundStyles.hill,
          landscapeBackgroundStyles.foreground,
          { backgroundColor: isDark ? typeColors.landscapeDarkForeground : typeColors.landscapeLightForeground },
        ]}
      />
      <View
        style={[
          landscapeBackgroundStyles.hill,
          landscapeBackgroundStyles.foregroundShade,
          {
            backgroundColor: isDark ? typeColors.landscapeDarkForegroundShade : typeColors.landscapeLightForegroundShade,
          },
        ]}
      />
    </View>
  );
};

export default LandscapeBackground;
