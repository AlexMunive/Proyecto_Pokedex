const { formatStatName } = require("./formatStatName");

it.each([
  ["special-attack", "SPECIAL-\nATTACK"],
  ["special-defense", "SPECIAL-\nDEFENSE"],
  ["hp", "HP"],
  ["speed", "SPEED"],
])("formats %s as %s", (name, expected) => {
  expect(formatStatName(name)).toBe(expected);
});
