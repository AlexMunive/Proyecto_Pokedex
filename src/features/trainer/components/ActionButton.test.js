const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const ActionButton = require("./ActionButton").default;

it.each([false, true])("invokes the action for secondary=%s", async (secondary) => {
  const onPress = jest.fn();
  const screen = await render(React.createElement(ActionButton, {
    label: "Continue", onPress, colors: lightColors, secondary,
  }));
  await fireEvent.press(screen.getByRole("button", { name: "Continue" }));
  expect(onPress).toHaveBeenCalledTimes(1);
});
