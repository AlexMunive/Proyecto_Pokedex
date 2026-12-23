const React = require("react");
const { Keyboard, Text } = require("react-native");
const { render, fireEvent } = require("@testing-library/react-native");
const Screen = require("./Screen").default;

jest.mock("@react-navigation/native", () => ({
  useTheme: () => ({ colors: { background: "#ffffff" } }),
}));

jest.mock("react-native-safe-area-context", () => {
  const React = require("react");
  const { View } = require("react-native");
  return {
    SafeAreaView: ({ children, ...props }) => React.createElement(View, { ...props, testID: "safe-area" }, children),
  };
});

jest.mock("./LandscapeBackground", () => () => null);

afterEach(() => {
  jest.restoreAllMocks();
});

it("renders children, preserves safe-area edges and dismisses the keyboard", async () => {
  const dismiss = jest.spyOn(Keyboard, "dismiss").mockImplementation(() => {});
  const screen = await render(React.createElement(
    Screen,
    { edges: ["top", "bottom"] },
    React.createElement(Text, null, "Content"),
  ));
  expect(screen.getByTestId("safe-area").props.edges).toEqual(["top", "bottom"]);
  await fireEvent.press(screen.getByText("Content"));
  expect(dismiss).toHaveBeenCalledTimes(1);
});

it("does not dismiss the keyboard when the screen is scrollable", async () => {
  const dismiss = jest.spyOn(Keyboard, "dismiss").mockImplementation(() => {});
  const screen = await render(React.createElement(
    Screen,
    { scrollable: true },
    React.createElement(Text, null, "Content"),
  ));
  await fireEvent.press(screen.getByText("Content"));
  expect(dismiss).not.toHaveBeenCalled();
});
