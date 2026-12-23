const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const OptionButton = require("./OptionButton").default;

it("reports its selected state and invokes the selection callback", async () => {
  const onPress = jest.fn();
  const screen = await render(React.createElement(OptionButton, {
    label: "water", selected: true, onPress, colors: lightColors,
  }));
  const option = screen.getByRole("radio", { name: "water" });
  expect(option.props.accessibilityState.selected).toBe(true);
  await fireEvent.press(option);
  expect(onPress).toHaveBeenCalledTimes(1);
});
