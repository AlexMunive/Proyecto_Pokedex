const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { useGetPokemonDetail } = require("../hooks/usePokemonQueries");
const PokemonDetailsScreen = require("./PokemonDetailsScreen").default;

jest.mock("@react-navigation/native", () => ({
  useRoute: () => ({ params: { name: "pikachu" } }),
}));

jest.mock("../hooks/usePokemonQueries", () => ({
  useGetPokemonDetail: jest.fn(),
}));

jest.mock("../../../shared/components/Screen", () => {
  const React = require("react");
  const { View } = require("react-native");
  return ({ children }) => React.createElement(View, null, children);
});

jest.mock("expo-linear-gradient", () => {
  const React = require("react");
  const { View } = require("react-native");
  return { LinearGradient: ({ children }) => React.createElement(View, null, children) };
});

const pokemon = {
  id: 25,
  name: "pikachu",
  weight: 60,
  height: 4,
  sprites: { front_default: null },
  types: [{ type: { name: "electric" } }],
  abilities: [{ ability: { name: "static" }, is_hidden: true }],
  stats: [{ base_stat: 35, stat: { name: "hp" } }],
  moves: Array.from({ length: 21 }, (_, index) => ({ move: { name: `move-${index}` } })),
};

it("shows a loading state", async () => {
  useGetPokemonDetail.mockReturnValue({ isLoading: true });
  const screen = await render(React.createElement(PokemonDetailsScreen));
  expect(screen.getByText("Cargando información…")).toBeTruthy();
  expect(useGetPokemonDetail).toHaveBeenCalledWith("pikachu");
});

it("offers a retry when details cannot be loaded", async () => {
  const refetch = jest.fn();
  useGetPokemonDetail.mockReturnValue({ isLoading: false, isError: true, refetch });
  const screen = await render(React.createElement(PokemonDetailsScreen));
  expect(screen.getByText("No se pudo cargar la información del Pokémon.")).toBeTruthy();
  await fireEvent.press(screen.getByText("Try again"));
  expect(refetch).toHaveBeenCalled();
});

it("shows details and paginates movements", async () => {
  useGetPokemonDetail.mockReturnValue({ data: pokemon, isLoading: false, isError: false });
  const screen = await render(React.createElement(PokemonDetailsScreen));
  expect(screen.getByText("pikachu")).toBeTruthy();
  expect(screen.getByText("6 kg")).toBeTruthy();
  expect(screen.getByText("Hidden")).toBeTruthy();
  expect(screen.getByText("move 0")).toBeTruthy();
  expect(screen.queryByText("move 20")).toBeNull();

  await fireEvent.press(screen.getByLabelText("Next page of movements"));
  expect(screen.getByText("move 20")).toBeTruthy();
  expect(screen.queryByText("move 0")).toBeNull();
  await fireEvent.press(screen.getByLabelText("Previous page of movements"));
  expect(screen.getByText("move 0")).toBeTruthy();
});
