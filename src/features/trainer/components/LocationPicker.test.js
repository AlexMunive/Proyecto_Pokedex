const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const LocationPicker = require("./LocationPicker").default;

jest.mock("@react-native-picker/picker", () => {
  const React = require("react");
  const { Text, View } = require("react-native");
  const Picker = (props) => React.createElement(View, props, props.children);
  Picker.Item = ({ label }) => React.createElement(Text, null, label);
  return { Picker };
});

it("shows options and sends the selected code to the callback", async () => {
  const onChange = jest.fn();
  const screen = await render(React.createElement(LocationPicker, {
    label: "Department",
    value: "",
    options: [{ code: "15", name: "LIMA" }],
    onChange,
    colors: lightColors,
  }));
  expect(screen.getByText("Select department")).toBeTruthy();
  expect(screen.getByText("LIMA")).toBeTruthy();
  await fireEvent(screen.getByLabelText("Department"), "valueChange", "15");
  expect(onChange).toHaveBeenCalledWith("15");
});

it("marks unavailable selections as disabled and displays validation errors", async () => {
  const screen = await render(React.createElement(LocationPicker, {
    label: "Province",
    value: "",
    options: [],
    onChange: jest.fn(),
    colors: lightColors,
    disabled: true,
    error: "Select a province.",
  }));
  expect(screen.getByLabelText("Province").props.accessibilityState.disabled).toBe(true);
  expect(screen.getByText("Select a province.")).toBeTruthy();
});
