const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const TrainerCard = require("./TrainerCard").default;

it("displays the profile and offers editing", async () => {
  const onEdit = jest.fn();
  const screen = await render(React.createElement(TrainerCard, {
    profile: {
      fullName: "Ash Ketchum",
      age: 18,
      email: "ash@example.com",
      department: "15",
      province: "1501",
      district: "150101",
      favoriteType: "water",
    },
    colors: lightColors,
    onEdit,
  }));
  expect(screen.getByText("Ash Ketchum")).toBeTruthy();
  expect(screen.getByText("18 years")).toBeTruthy();
  expect(screen.getByText("ash@example.com")).toBeTruthy();
  expect(screen.getAllByText("LIMA")).toHaveLength(3);
  expect(screen.getByText("water")).toBeTruthy();
  await fireEvent.press(screen.getByText("Edit card"));
  expect(onEdit).toHaveBeenCalledTimes(1);
});
