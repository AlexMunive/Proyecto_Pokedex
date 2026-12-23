const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { useNavigation } = require("@react-navigation/native");
const queries = require("../hooks/usePokemonQueries");
const PokedexScreen = require("./PokedexScreen").default;

jest.mock("@react-navigation/native", () => ({
  useNavigation: jest.fn(),
}));

jest.mock("react-native-safe-area-context", () =>
  require("react-native-safe-area-context/jest/mock").default,
);

jest.mock("../hooks/usePokemonQueries", () => ({
  useGetPokemonPage: jest.fn(),
  useGetPokemonByType: jest.fn(),
  useGetPokemonDetail: jest.fn(),
  useGetPokemonTypes: jest.fn(),
}));

jest.mock("../components/PokemonCard", () => {
  const React = require("react");
  const { Pressable, Text } = require("react-native");
  return ({ item, onPress }) =>
    React.createElement(Pressable, { onPress: () => onPress(item.name) }, React.createElement(Text, null, item.name));
});

jest.mock("../../../shared/components/LandscapeBackground", () => () => null);

beforeEach(() => {
  jest.clearAllMocks();
  useNavigation.mockReturnValue({ navigate: jest.fn() });
  queries.useGetPokemonTypes.mockReturnValue({ data: { results: [{ name: "water" }] }, isError: false });
  queries.useGetPokemonPage.mockImplementation((offset) => ({
    data: { count: 40, results: [{ name: offset === 0 ? "pikachu" : "charmander" }] },
    isLoading: false,
    refetch: jest.fn(),
  }));
  queries.useGetPokemonByType.mockReturnValue({
    data: { pokemon: [{ pokemon: { name: "squirtle" } }] },
    isError: false,
    isLoading: false,
    refetch: jest.fn(),
  });
  queries.useGetPokemonDetail.mockImplementation((name) => ({
    data: name ? { name } : undefined,
    isError: false,
    isLoading: false,
    refetch: jest.fn(),
  }));
});

it("filters by type, searches and clears the search", async () => {
  const screen = await render(React.createElement(PokedexScreen));
  expect(screen.getByText("pikachu")).toBeTruthy();
  await fireEvent.press(screen.getByText("water"));
  expect(screen.getByText("squirtle")).toBeTruthy();
  expect(screen.getByText("Type: water")).toBeTruthy();

  await fireEvent.changeText(screen.getByLabelText("Buscar Pokémon por nombre"), "  PIKACHU  ");
  await fireEvent.press(screen.getByLabelText("Search"));
  expect(screen.getByText("Result")).toBeTruthy();
  expect(screen.getByText("pikachu")).toBeTruthy();
  await fireEvent.press(screen.getByText("Clear"));
  expect(screen.getByText("Pokémon")).toBeTruthy();
});

it("paginates and opens a Pokémon", async () => {
  const navigate = jest.fn();
  useNavigation.mockReturnValue({ navigate });
  const screen = await render(React.createElement(PokedexScreen));
  await fireEvent.press(screen.getByText("Next >"));
  expect(screen.getByText("charmander")).toBeTruthy();
  await fireEvent.press(screen.getByText("charmander"));
  expect(navigate).toHaveBeenCalledWith("PokemonDetails", { name: "charmander" });
});

it("shows a retry action when the list fails", async () => {
  const refetch = jest.fn();
  queries.useGetPokemonPage.mockReturnValue({ error: new Error("Network error"), isLoading: false, refetch });
  const screen = await render(React.createElement(PokedexScreen));
  expect(screen.getByText("Failed to load the Pokédex.")).toBeTruthy();
  await fireEvent.press(screen.getByText("Try again"));
  expect(refetch).toHaveBeenCalled();
});
