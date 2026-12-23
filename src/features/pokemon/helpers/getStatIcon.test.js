const { getStatIcon } = require("./getStatIcon");

it.each(["hp", "attack", "defense", "speed"])("provides an icon for %s in both themes", (name) => {
  expect(getStatIcon(name, false)).toBeDefined();
  expect(getStatIcon(name, true)).toBeDefined();
});

it("returns no icon for an unsupported statistic", () => {
  expect(getStatIcon("unknown", false)).toBeUndefined();
});
