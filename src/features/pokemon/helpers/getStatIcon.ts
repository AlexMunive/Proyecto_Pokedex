import type { ImageSourcePropType } from "react-native";

export const getStatIcon = (name: string, isDark: boolean): ImageSourcePropType | undefined => {
  switch (name) {
    case "hp":
      return isDark
        ? require("../../../shared/assets/images/heart-light.png")
        : require("../../../shared/assets/images/heart-dark.png");
    case "attack":
      return isDark
        ? require("../../../shared/assets/images/attack-light.png")
        : require("../../../shared/assets/images/attack-dark.png");
    case "defense":
      return isDark
        ? require("../../../shared/assets/images/defense-light.png")
        : require("../../../shared/assets/images/defense-dark.png");
    case "speed":
      return isDark
        ? require("../../../shared/assets/images/speed-light.png")
        : require("../../../shared/assets/images/speed-dark.png");
    default:
      return undefined;
  }
};
