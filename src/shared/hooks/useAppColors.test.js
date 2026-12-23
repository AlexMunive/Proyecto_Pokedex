const React = require("react");
const { renderHook, act } = require("@testing-library/react-native");
const { useAppColors } = require("./useAppColors");
const { useAppStore } = require("../store/useAppStore");
const { lightColors, darkColors } = require("../theme/theme");

it("updates colors when the theme changes", async () => {
  useAppStore.setState({ isDark: false });
  const { result } = await renderHook(() => useAppColors());
  expect(result.current).toEqual(lightColors);
  await act(() => useAppStore.getState().toggleTheme());
  expect(result.current).toEqual(darkColors);
  useAppStore.setState({ isDark: false });
});
