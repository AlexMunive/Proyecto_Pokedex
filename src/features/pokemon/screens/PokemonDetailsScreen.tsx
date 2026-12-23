import { RouteProp, useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

import { RootStackParamList } from "../../../navigation/types";
import MessageState from "../../../shared/components/MessageState";
import Screen from "../../../shared/components/Screen";
import { useAppColors } from "../../../shared/hooks/useAppColors";
import { opacity } from "../../../shared/styles/designTokens";
import { typeColors } from "../../../shared/theme/theme";
import PokemonFact from "../components/PokemonFact";
import PokemonTypeBadge from "../components/PokemonTypeBadge";
import { useGetPokemonDetail } from "../hooks/usePokemonQueries";
import { pokemonDetailsStyles as styles } from "../styles/pokemonDetailsStyles";
import { pokemonStyles } from "../styles/pokemonStyles";
import { MAX_BASE_STAT, MOVES_PER_PAGE } from "../constants/pokemonConstants";

const PokemonDetailsScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, "PokemonDetails">>();
  const colors = useAppColors();
  const [movePage, setMovePage] = useState(0);
  const {
    data: pokemon,
    isLoading: isPokemonDetailLoading,
    isError: isPokemonDetailError,
    refetch: refetchPokemonDetail,
  } = useGetPokemonDetail(route.params.name);

  const image = pokemon?.sprites.other?.["official-artwork"]?.front_default ?? pokemon?.sprites.front_default;

  // pagination
  const movePageCount = pokemon ? Math.max(1, Math.ceil(pokemon.moves.length / MOVES_PER_PAGE)) : 0;
  const moves = pokemon?.moves.slice(movePage * MOVES_PER_PAGE, (movePage + 1) * MOVES_PER_PAGE) ?? [];
  const isFirstMovePage = movePage === 0;
  const isLastMovePage = movePage >= movePageCount - 1;

  const goToPreviousMovePage = () => {
    setMovePage((current) => Math.max(0, current - 1));
  };

  const goToNextMovePage = () => {
    setMovePage((current) => Math.min(movePageCount - 1, current + 1));
  };

  if (isPokemonDetailLoading) {
    return (
      <Screen edges={["left", "right", "bottom"]}>
        <MessageState message="Cargando información…" loading />
      </Screen>
    );
  }

  if (isPokemonDetailError || !pokemon) {
    return (
      <Screen edges={["left", "right", "bottom"]}>
        <MessageState
          message="No se pudo cargar la información del Pokémon."
          onRetry={() => void refetchPokemonDetail()}
        />
      </Screen>
    );
  }

  const mainType = pokemon.types[0]?.type.name;
  const mainTypeColor = typeColors[mainType ?? ""] ?? colors.primary;

  return (
    <Screen scrollable edges={["left", "right", "bottom"]}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <LinearGradient colors={[mainTypeColor, colors.card]} style={styles.hero}>
            {image ? <Image source={{ uri: image }} style={styles.image} resizeMode="contain" /> : null}
          </LinearGradient>

          <View style={styles.profile}>
            <Text style={[styles.number, { color: colors.text, borderColor: colors.border }]}>#{pokemon.id}</Text>
            <View style={styles.nameRow}>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <Text style={[styles.name, { color: mainTypeColor }]}>{pokemon.name}</Text>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            </View>

            <View style={styles.facts}>
              <PokemonFact label="Weight" value={`${pokemon.weight / 10} kg`} color={colors} />
              <PokemonFact label="Height" value={`${pokemon.height / 10} m`} color={colors} />
            </View>

            <View style={styles.attributes}>
              <View style={styles.attributeGroup}>
                <Text style={[styles.attributeTitle, { color: colors.text }]}>
                  {pokemon.types.length > 1 ? "types" : "type"}
                </Text>
                <View style={pokemonStyles.cardTypes}>
                  {pokemon.types.map(({ type }) => (
                    <PokemonTypeBadge key={type.name} name={type.name} textColor={colors.text} />
                  ))}
                </View>
              </View>
              <View style={styles.attributeGroup}>
                <Text style={[styles.attributeTitle, { color: colors.text }]}>Abilities</Text>
                <View style={styles.badges}>
                  {pokemon.abilities.map(({ ability, is_hidden }) => (
                    <View key={ability.name} style={[styles.ability, { borderColor: colors.border }]}>
                      <Text style={[styles.abilityName, { color: colors.text }]}>{ability.name}</Text>
                      {is_hidden ? <Text style={[styles.hidden, { color: colors.muted }]}>Hidden</Text> : null}
                    </View>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.sectionHeading}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Stats</Text>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            </View>
            <View style={styles.stats}>
              {pokemon.stats.map((stat) => (
                <View key={stat.stat.name} style={[styles.stat, { borderColor: colors.border }]}>
                  <View style={styles.statLabels}>
                    <Text style={[styles.statName, { color: colors.text }]}>{stat.stat.name.replace(/-/g, " ")}</Text>
                    <Text style={[styles.statValue, { color: colors.text }]}>
                      {stat.base_stat}/{MAX_BASE_STAT}
                    </Text>
                  </View>
                  <View style={[styles.track, { backgroundColor: colors.track, borderColor: colors.border }]}>
                    <LinearGradient
                      colors={[mainTypeColor, colors.card]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1.7, y: 0 }}
                      style={[styles.progress, { width: `${Math.min(100, (stat.base_stat / MAX_BASE_STAT) * 100)}%` }]}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={[styles.card, styles.movesCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Movements</Text>
          <View style={styles.movesRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Previous page of movements"
              accessibilityState={{ disabled: isFirstMovePage }}
              disabled={isFirstMovePage}
              onPress={goToPreviousMovePage}
              style={[styles.arrowButton, { opacity: isFirstMovePage ? opacity.disabled : 1 }]}
            >
              <Text style={[styles.arrow, { color: mainTypeColor }]}>‹</Text>
            </Pressable>
            <View style={styles.moves}>
              {moves.map(({ move }) => (
                <Text key={move.name} style={[styles.move, { color: colors.text, backgroundColor: colors.track }]}>
                  {move.name.replace(/-/g, " ")}
                </Text>
              ))}
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Next page of movements"
              accessibilityState={{ disabled: isLastMovePage }}
              disabled={isLastMovePage}
              onPress={goToNextMovePage}
              style={[styles.arrowButton, { opacity: isLastMovePage ? opacity.disabled : 1 }]}
            >
              <Text style={[styles.arrow, { color: mainTypeColor }]}>›</Text>
            </Pressable>
          </View>
          <Text style={[styles.pageNumber, { color: colors.text, borderColor: mainTypeColor }]}>
            {movePage + 1} / {movePageCount}
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
};

export default PokemonDetailsScreen;
