const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { useGetPokemonDetail } = require("../hooks/usePokemonQueries");
const PokemonCard = require("./PokemonCard").default;

jest.mock("../hooks/usePokemonQueries", () => ({
  useGetPokemonDetail: jest.fn(),
}));

jest.mock("expo-linear-gradient", () => {
  const React = require("react");
  const { View } = require("react-native");
  return { LinearGradient: ({ children }) => React.createElement(View, null, children) };
});

it("renders loaded Pokémon information and opens its details", async () => {
  const onPress = jest.fn();
  useGetPokemonDetail.mockReturnValue({
    data: {
      name: "pikachu",
      sprites: { front_default: null },
      types: [{ type: { name: "electric" } }],
      stats: [{ base_stat: 35, stat: { name: "hp" } }],
    },
    isLoading: false,
    isError: false,
  });
  const screen = await render(React.createElement(PokemonCard, { item: { name: "pikachu" }, onPress }));
  expect(screen.getByText("electric")).toBeTruthy();
  expect(screen.getByText("35")).toBeTruthy();
  await fireEvent.press(screen.getByLabelText("View details of pikachu"));
  expect(onPress).toHaveBeenCalledWith("pikachu");
});

it.each([
  [{ isLoading: true, isError: false }, "Loading…"],
  [{ isLoading: false, isError: true }, "Not available"],
])("shows a placeholder when details are unavailable", async (query, expected) => {
  useGetPokemonDetail.mockReturnValue(query);
  const screen = await render(React.createElement(PokemonCard, { item: { name: "pikachu" }, onPress: jest.fn() }));
  expect(screen.getByText(expected)).toBeTruthy();
});
