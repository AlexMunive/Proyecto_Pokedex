const { getTypeIcon } = require("./getTypeIcon");

it.each([
  "normal", "fighting", "flying", "poison", "ground", "rock", "bug", "ghost", "steel", "fire",
  "water", "grass", "electric", "psychic", "ice", "dragon", "dark", "fairy", "stellar",
])("provides an icon for %s", (type) => {
  expect(getTypeIcon(type)).toBeDefined();
});

it("provides a fallback icon for an unknown type", () => {
  expect(getTypeIcon("unknown-type")).toBeDefined();
});
