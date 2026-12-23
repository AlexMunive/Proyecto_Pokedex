const React = require("react");
const { render } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const ReviewRow = require("./ReviewRow").default;

it("shows the label and supplied value", async () => {
  const screen = await render(React.createElement(ReviewRow, { label: "Name", value: "Ash", colors: lightColors }));
  expect(screen.getByText("Name")).toBeTruthy();
  expect(screen.getByText("Ash")).toBeTruthy();
});

it("shows a placeholder for a missing value", async () => {
  const screen = await render(React.createElement(ReviewRow, { label: "Name", value: "", colors: lightColors }));
  expect(screen.getByText("—")).toBeTruthy();
});
