const React = require("react");
const { render } = require("@testing-library/react-native");
const PokemonTypeBadge = require("./PokemonTypeBadge").default;

it("shows the type name", async () => {
  const screen = await render(React.createElement(PokemonTypeBadge, { name: "water", textColor: "#000" }));
  expect(screen.getByText("water")).toBeTruthy();
});
