const React = require("react");
const { render, fireEvent, waitFor } = require("@testing-library/react-native");
const { useNavigation } = require("@react-navigation/native");
const { useTrainerStore } = require("../../trainer/store/useTrainerStore");
const HomeScreen = require("./HomeScreen").default;

jest.mock("@react-navigation/native", () => ({
  useNavigation: jest.fn(),
}));

jest.mock("../../../shared/components/Screen", () => {
  const React = require("react");
  const { View } = require("react-native");
  return ({ children }) => React.createElement(View, null, children);
});

beforeEach(() => {
  useTrainerStore.setState({ trainerName: "", trainerProfile: null });
});

it("requires a trainer name before navigating", async () => {
  const replace = jest.fn();
  useNavigation.mockReturnValue({ replace });
  const screen = await render(React.createElement(HomeScreen));

  await fireEvent.press(screen.getByText("Start"));
  expect(await screen.findByText("Enter your trainer name.")).toBeTruthy();
  expect(replace).not.toHaveBeenCalled();

  await fireEvent.changeText(screen.getByLabelText("Trainer name"), "  Ash  ");
  await fireEvent.press(screen.getByText("Start"));
  await waitFor(() => expect(replace).toHaveBeenCalledWith("MainTabs"));
  expect(useTrainerStore.getState().trainerName).toBe("Ash");
});
