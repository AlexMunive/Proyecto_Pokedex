const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const FormField = require("./FormField").default;

it("shows a validation error and reports edited text", async () => {
  const onChangeText = jest.fn();
  const screen = await render(React.createElement(FormField, {
    label: "Age",
    placeholder: "Your age",
    value: "17",
    error: "You must be at least 18 years old.",
    onChangeText,
    colors: lightColors,
    keyboardType: "number-pad",
  }));
  expect(screen.getByText("You must be at least 18 years old.")).toBeTruthy();
  await fireEvent.changeText(screen.getByLabelText("Age"), "18");
  expect(onChangeText).toHaveBeenCalledWith("18");
});
