import { LinearGradient } from "expo-linear-gradient";
import { Image, Pressable, Text, View } from "react-native";
import { pokemonStyles } from "../styles/pokemonStyles";
import { useGetPokemonDetail } from "../hooks/usePokemonQueries";
import { useAppColors } from "../../../shared/hooks/useAppColors";
import { useAppStore } from "../../../shared/store/useAppStore";
import { fontSizes } from "../../../shared/styles/designTokens";
import { typeColors } from "../../../shared/theme/theme";
import { formatStatName } from "../helpers/formatStatName";
import { getStatIcon } from "../helpers/getStatIcon";
import { PokemonCardProps } from "../types/pokemonScreen";
import PokemonTypeBadge from "./PokemonTypeBadge";

const PokemonCard = ({ item, onPress }: PokemonCardProps) => {
  const colors = useAppColors();
  const isDark = useAppStore((state) => state.isDark);

  const {
    data: pokemonData,
    isError: isPokemonDetailError,
    isLoading: isPokemonDetailLoading,
  } = useGetPokemonDetail(item.name);

  const mainType = pokemonData?.types[0]?.type.name;
  const mainTypeColor = typeColors[mainType ?? ""] ?? colors.primary;
  const imageGradientColors: [string, string] = [mainTypeColor, colors.card];

  const image = pokemonData?.sprites.other?.["official-artwork"]?.front_default ?? pokemonData?.sprites.front_default;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View details of ${item.name}`}
      onPress={() => onPress(item.name)}
      style={[
        pokemonStyles.cardSurface,
        pokemonStyles.card,
        {
          borderColor: mainType ? mainTypeColor : colors.border,
          shadowColor: colors.shadow,
        },
      ]}
    >
      <LinearGradient
        colors={imageGradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={pokemonStyles.imageArea}
      >
        {image ? (
          <Image source={{ uri: image }} style={pokemonStyles.image} resizeMode="contain" />
        ) : (
          <Text style={{ color: colors.muted, fontSize: fontSizes.sm }}>
            {isPokemonDetailLoading && !isPokemonDetailError ? "Loading…" : "Not available"}
          </Text>
        )}
      </LinearGradient>
      <View style={[pokemonStyles.cardContent, { backgroundColor: colors.card }]}>
        <Text style={[pokemonStyles.name, { color: mainTypeColor }]}>{pokemonData?.name ?? item.name}</Text>
        {pokemonData ? (
          <View style={pokemonStyles.cardTypes}>
            {pokemonData.types.map(({ type }) => (
              <PokemonTypeBadge key={type.name} name={type.name} textColor={colors.text} />
            ))}
          </View>
        ) : null}
        {pokemonData ? (
          <View style={[pokemonStyles.cardStats, { borderTopColor: colors.border }]}>
            {pokemonData.stats.map(({ base_stat, stat }) => {
              const icon = getStatIcon(stat.name, isDark);

              return (
                <View key={stat.name} style={pokemonStyles.cardStat}>
                  <View style={pokemonStyles.cardStatLabelContainer}>
                    <Text
                      style={[
                        pokemonStyles.cardStatLabel,
                        icon !== undefined && pokemonStyles.cardStatLabelWithIcon,
                        { color: colors.muted },
                      ]}
                    >
                      {formatStatName(stat.name)}
                    </Text>
                    {icon !== undefined ? (
                      <Image accessible={false} source={icon} style={pokemonStyles.cardStatIcon} />
                    ) : null}
                  </View>
                  <Text style={[pokemonStyles.cardStatValue, { color: mainTypeColor }]}>{base_stat}</Text>
                </View>
              );
            })}
          </View>
        ) : null}
      </View>
    </Pressable>
  );
};

export default PokemonCard;
