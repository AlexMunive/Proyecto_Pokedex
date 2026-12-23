import { Image, Text, View } from "react-native";
import { typeBadgeColors, typeColors } from "../../../shared/theme/theme";
import { getTypeIcon } from "../helpers/getTypeIcon";
import { pokemonStyles } from "../styles/pokemonStyles";
import { PokemonTypeBadgeProps } from "../types/pokemonScreen";

const PokemonTypeBadge = ({ name, textColor }: PokemonTypeBadgeProps) => {
  return (
    <View style={[pokemonStyles.typeBadge, { backgroundColor: typeBadgeColors[name] }]}>
      <Image
        accessible={false}
        source={getTypeIcon(name)}
        style={[pokemonStyles.typeBadgeIcon, { tintColor: typeColors[name] }]}
      />
      <Text style={[pokemonStyles.typeBadgeText, { color: textColor }]}>{name}</Text>
    </View>
  );
};

export default PokemonTypeBadge;
