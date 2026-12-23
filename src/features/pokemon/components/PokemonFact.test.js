const React = require("react");
const { render } = require("@testing-library/react-native");
const PokemonFact = require("./PokemonFact").default;

it("shows the label and value of a Pokémon fact", async () => {
  const screen = await render(React.createElement(PokemonFact, { label: "Weight", value: "6 kg", color: { text: "#000" } }));
  expect(screen.getByText("Weight")).toBeTruthy();
  expect(screen.getByText("6 kg")).toBeTruthy();
});
