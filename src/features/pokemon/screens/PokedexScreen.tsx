import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import MessageState from "../../../shared/components/MessageState";
import LandscapeBackground from "../../../shared/components/LandscapeBackground";
import { useAppColors } from "../../../shared/hooks/useAppColors";
import { opacity } from "../../../shared/styles/designTokens";
import { useTrainerStore } from "../../trainer/store/useTrainerStore";
import PokemonCard from "../components/PokemonCard";
import { POKEMON_PAGE_SIZE } from "../constants/pokemonConstants";
import {
  useGetPokemonByType,
  useGetPokemonDetail,
  useGetPokemonPage,
  useGetPokemonTypes,
} from "../hooks/usePokemonQueries";
import { pokemonStyles } from "../styles/pokemonStyles";
import { PokemonListItem } from "../types/pokemon";
import { RootStackParamList } from "../../../navigation/types";

const PokedexScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, "MainTabs">>();

  const colors = useAppColors();
  const trainerName = useTrainerStore((state) => state.trainerName);
  const { width } = useWindowDimensions();

  const numColumns = width >= 768 ? 3 : width >= 480 ? 2 : 1;

  const [page, setPage] = useState(0);
  const [searchName, setSearchName] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const { data: pokemonTypesData, isError: isPokemonTypesError } = useGetPokemonTypes();

  const {
    data: pokemonPageData,
    isLoading: isPokemonPageLoading,
    error: pokemonPageError,
    refetch: refetchPokemonPage,
  } = useGetPokemonPage(page * POKEMON_PAGE_SIZE, POKEMON_PAGE_SIZE, selectedType === "all" && !submittedSearch);

  const {
    data: pokemonByTypeData,
    isError: isPokemonByTypeError,
    isLoading: isPokemonByTypeLoading,
    refetch: refetchPokemonByType,
  } = useGetPokemonByType(selectedType, selectedType !== "all" && !submittedSearch);

  const {
    data: pokemonDetailData,
    isError: isPokemonDetailError,
    isLoading: isPokemonDetailLoading,
    refetch: refetchPokemonDetail,
  } = useGetPokemonDetail(submittedSearch, Boolean(submittedSearch));

  const onSubmit = () => {
    const searchText = searchName.trim().toLowerCase();

    if (!searchText) {
      clearSearch();
      return;
    }

    setPage(0);
    setSelectedType("all");
    setSubmittedSearch(searchText);
  };

  const chooseType = (type: string) => {
    setPage(0);
    setSearchName("");
    setSelectedType(type);
    setSubmittedSearch("");
  };

  const clearSearch = () => {
    setSearchName("");
    setSelectedType("all");
    setSubmittedSearch("");
    setPage(0);
  };

  const onRetry = () => {
    if (submittedSearch) {
      refetchPokemonDetail();
      return;
    }

    if (selectedType === "all") {
      refetchPokemonPage();
      return;
    }

    refetchPokemonByType();
  };

  let items: Pick<PokemonListItem, "name">[] = [];

  if (submittedSearch) {
    if (pokemonDetailData) {
      items = [pokemonDetailData];
    }
  } else if (selectedType === "all") {
    items = pokemonPageData?.results ?? [];
  } else {
    const pokemonByType = pokemonByTypeData?.pokemon ?? [];
    const start = page * POKEMON_PAGE_SIZE;
    const end = start + POKEMON_PAGE_SIZE;

    items = pokemonByType.slice(start, end).map((item) => item.pokemon);
  }

  const listKey = `${selectedType === "all" ? "all" : "filtered"}-pokemon-${numColumns}`;

  const isLoading = submittedSearch
    ? isPokemonDetailLoading
    : selectedType === "all"
      ? isPokemonPageLoading
      : isPokemonByTypeLoading;

  const hasError = submittedSearch
    ? isPokemonDetailError
    : selectedType === "all"
      ? Boolean(pokemonPageError)
      : isPokemonByTypeError;

  const pageCount = Math.ceil(
    (selectedType === "all" ? (pokemonPageData?.count ?? 0) : (pokemonByTypeData?.pokemon.length ?? 0)) /
      POKEMON_PAGE_SIZE,
  );

  const isFirstPage = page === 0;
  const isLastPage = page >= pageCount - 1;

  const showPagination = !submittedSearch && !isLoading && !hasError && pageCount > 1;

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: "transparent" }}>
      <LandscapeBackground />
      <FlatList
        key={listKey}
        data={items}
        keyboardShouldPersistTaps="handled"
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? pokemonStyles.cardRow : undefined}
        contentContainerStyle={pokemonStyles.listContent}
        ListHeaderComponent={
          <View>
            <Text style={[pokemonStyles.greeting, { color: colors.text }]}>¡Welcome, {trainerName || "trainer"}!</Text>

            <Text style={[pokemonStyles.subtitle, { color: colors.muted }]}>Find your next Pokémon.</Text>

            <View style={pokemonStyles.searchRow}>
              <View
                style={[
                  pokemonStyles.searchInputContainer,
                  {
                    backgroundColor: colors.homeInput,
                    borderColor: colors.homeBorder,
                    shadowColor: colors.text,
                  },
                ]}
              >
                <View pointerEvents="none" style={pokemonStyles.searchIcon}>
                  <View style={[pokemonStyles.searchIconCircle, { borderColor: colors.muted }]} />
                  <View style={[pokemonStyles.searchIconHandle, { backgroundColor: colors.muted }]} />
                </View>
                <TextInput
                  accessibilityLabel="Buscar Pokémon por nombre"
                  onChangeText={setSearchName}
                  onSubmitEditing={onSubmit}
                  placeholder="Ex. pikachu"
                  placeholderTextColor={colors.muted}
                  returnKeyType="search"
                  style={[pokemonStyles.input, { color: colors.text }]}
                  value={searchName}
                />
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Search"
                disabled={isPokemonDetailLoading}
                onPress={onSubmit}
                style={[
                  pokemonStyles.searchButton,
                  { backgroundColor: colors.accent, borderColor: colors.accentDark, shadowColor: colors.accentDark },
                ]}
              >
                <Text
                  style={[
                    pokemonStyles.searchButtonText,
                    isPokemonDetailLoading && pokemonStyles.searchButtonTextHidden,
                  ]}
                >
                  Search
                </Text>
                {isPokemonDetailLoading ? (
                  <ActivityIndicator color={colors.onAccent} size="small" style={pokemonStyles.searchButtonLoading} />
                ) : null}
              </Pressable>

              {submittedSearch ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={clearSearch}
                  style={[
                    pokemonStyles.searchButton,
                    { backgroundColor: colors.accent, borderColor: colors.accentDark, shadowColor: colors.accentDark },
                  ]}
                >
                  <Text style={pokemonStyles.searchButtonText}>Clear</Text>
                </Pressable>
              ) : null}
            </View>

            <Text style={[pokemonStyles.sectionTitle, { color: colors.text }]}>Types</Text>

            {isPokemonTypesError ? (
              <Text style={[pokemonStyles.error, { color: colors.danger }]}>Failed to load types.</Text>
            ) : pokemonTypesData ? (
              <View
                style={[
                  pokemonStyles.typeSelect,
                  { backgroundColor: colors.homeInput, borderColor: colors.homeBorder },
                ]}
              >
                <ScrollView
                  horizontal
                  nestedScrollEnabled
                  showsHorizontalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                  contentContainerStyle={pokemonStyles.typeButtons}
                >
                  {[{ name: "all" }, ...pokemonTypesData.results].map((type) => (
                    <Pressable
                      key={type.name}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selectedType === type.name && !submittedSearch }}
                      onPress={() => {
                        if (type.name !== selectedType || submittedSearch) {
                          chooseType(type.name);
                        }
                      }}
                      style={[
                        pokemonStyles.typeButton,
                        {
                          backgroundColor:
                            selectedType === type.name && !submittedSearch ? colors.card : colors.homeInput,
                          borderColor:
                            selectedType === type.name && !submittedSearch ? colors.primary : colors.homeBorder,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          pokemonStyles.typeButtonText,
                          { color: selectedType === type.name && !submittedSearch ? colors.primary : colors.text },
                        ]}
                      >
                        {type.name}
                      </Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            ) : (
              <Text style={{ color: colors.muted }}>Loading types...</Text>
            )}

            <Text style={[pokemonStyles.sectionTitle, { color: colors.text }]}>
              {submittedSearch ? "Result" : selectedType === "all" ? "Pokémon" : `Type: ${selectedType}`}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <PokemonCard item={item} onPress={(name) => navigation.navigate("PokemonDetails", { name })} />
        )}
        ListEmptyComponent={
          isLoading ? (
            <MessageState message="Loading Pokémon…" loading />
          ) : hasError ? (
            <MessageState
              message={
                submittedSearch ? "Pokémon not found. Check the name and try again." : "Failed to load the Pokédex."
              }
              onRetry={onRetry}
            />
          ) : (
            <MessageState message="No Pokémon to display." />
          )
        }
        ListFooterComponent={
          showPagination ? (
            <View style={pokemonStyles.pagination}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: isFirstPage }}
                disabled={isFirstPage}
                onPress={() => setPage(page - 1)}
                style={[
                  pokemonStyles.pageButton,
                  {
                    backgroundColor: colors.accent,
                    opacity: isFirstPage ? opacity.disabled : 1,
                  },
                ]}
              >
                <Text style={pokemonStyles.pageButtonText}>&lt; Previous</Text>
              </Pressable>

              <Text style={{ color: colors.text }}>
                {page + 1} / {pageCount}
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: isLastPage }}
                disabled={isLastPage}
                onPress={() => setPage(page + 1)}
                style={[
                  pokemonStyles.pageButton,
                  {
                    backgroundColor: colors.accent,
                    opacity: isLastPage ? opacity.disabled : 1,
                  },
                ]}
              >
                <Text style={pokemonStyles.pageButtonText}>Next &gt;</Text>
              </Pressable>
            </View>
          ) : undefined
        }
      />
    </SafeAreaView>
  );
};

export default PokedexScreen;
