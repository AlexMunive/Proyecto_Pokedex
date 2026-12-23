const { useAppStore } = require("./useAppStore");

beforeEach(() => {
  useAppStore.setState({ isDark: false });
});

it("toggles the theme in both directions", () => {
  useAppStore.getState().toggleTheme();
  expect(useAppStore.getState().isDark).toBe(true);
  useAppStore.getState().toggleTheme();
  expect(useAppStore.getState().isDark).toBe(false);
});
