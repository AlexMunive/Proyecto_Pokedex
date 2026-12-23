const React = require("react");
const { render } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const ReviewStep = require("./ReviewStep").default;

it("shows the trainer details and resolved location for review", async () => {
  const screen = await render(React.createElement(ReviewStep, {
    values: {
      fullName: "Ash Ketchum",
      age: "18",
      email: "ash@example.com",
      department: "15",
      province: "1501",
      district: "150101",
      favoriteType: "water",
    },
    colors: lightColors,
  }));
  expect(screen.getByText("Ash Ketchum")).toBeTruthy();
  expect(screen.getByText("18 years")).toBeTruthy();
  expect(screen.getByText("ash@example.com")).toBeTruthy();
  expect(screen.getAllByText("LIMA")).toHaveLength(3);
  expect(screen.getByText("water")).toBeTruthy();
});
