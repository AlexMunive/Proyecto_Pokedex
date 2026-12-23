const React = require("react");
const { render, act } = require("@testing-library/react-native");
const { useAppStore } = require("../store/useAppStore");
const { typeColors } = require("../theme/theme");
const LandscapeBackground = require("./LandscapeBackground").default;

jest.mock("expo-linear-gradient", () => {
  const React = require("react");
  const { View } = require("react-native");
  return {
    LinearGradient: ({ colors }) => React.createElement(View, { accessibilityLabel: colors[0] }),
  };
});

it("uses the dark landscape when dark mode is enabled", async () => {
  useAppStore.setState({ isDark: true });
  const screen = await render(React.createElement(LandscapeBackground));
  expect(screen.getByLabelText(typeColors.landscapeDarkSkyTop)).toBeTruthy();
  useAppStore.setState({ isDark: false });
});

it("updates the landscape when the theme changes", async () => {
  useAppStore.setState({ isDark: false });
  const screen = await render(React.createElement(LandscapeBackground));
  expect(screen.getByLabelText(typeColors.landscapeLightSkyTop)).toBeTruthy();
  await act(() => {
    useAppStore.getState().toggleTheme();
  });
  expect(screen.getByLabelText(typeColors.landscapeDarkSkyTop)).toBeTruthy();
  await act(() => {
    useAppStore.getState().toggleTheme();
  });
});
