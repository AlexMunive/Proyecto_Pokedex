import type { ImageSourcePropType } from "react-native";

export const getTypeIcon = (name: string): ImageSourcePropType => {
  switch (name) {
    case "normal":
      return require("../../../shared/assets/images/types/normal.png");
    case "fighting":
      return require("../../../shared/assets/images/types/fighting.png");
    case "flying":
      return require("../../../shared/assets/images/types/flying.png");
    case "poison":
      return require("../../../shared/assets/images/types/poison.png");
    case "ground":
      return require("../../../shared/assets/images/types/ground.png");
    case "rock":
      return require("../../../shared/assets/images/types/rock.png");
    case "bug":
      return require("../../../shared/assets/images/types/bug.png");
    case "ghost":
      return require("../../../shared/assets/images/types/ghost.png");
    case "steel":
      return require("../../../shared/assets/images/types/steel.png");
    case "fire":
      return require("../../../shared/assets/images/types/fire.png");
    case "water":
      return require("../../../shared/assets/images/types/water.png");
    case "grass":
      return require("../../../shared/assets/images/types/grass.png");
    case "electric":
      return require("../../../shared/assets/images/types/electric.png");
    case "psychic":
      return require("../../../shared/assets/images/types/psychic.png");
    case "ice":
      return require("../../../shared/assets/images/types/ice.png");
    case "dragon":
      return require("../../../shared/assets/images/types/dragon.png");
    case "dark":
      return require("../../../shared/assets/images/types/dark.png");
    case "fairy":
      return require("../../../shared/assets/images/types/fairy.png");
    case "stellar":
      return require("../../../shared/assets/images/types/stellar.png");
    default:
      return require("../../../shared/assets/images/types/unknown.png");
  }
};
