const React = require("react");
const { render, fireEvent, waitFor } = require("@testing-library/react-native");
const { useGetPokemonTypes } = require("../../pokemon/hooks/usePokemonQueries");
const { useTrainerStore } = require("../store/useTrainerStore");
const { useAppStore } = require("../../../shared/store/useAppStore");
const TrainerScreen = require("./TrainerScreen").default;

jest.mock("../../pokemon/hooks/usePokemonQueries", () => ({
  useGetPokemonTypes: jest.fn(),
}));

jest.mock("@react-native-picker/picker", () => {
  const React = require("react");
  const { View } = require("react-native");
  const Picker = (props) => React.createElement(View, props, props.children);
  Picker.Item = () => null;
  return { Picker };
});

jest.mock("react-native-safe-area-context", () =>
  require("react-native-safe-area-context/jest/mock").default,
);

beforeEach(() => {
  useTrainerStore.setState({ trainerName: "", trainerProfile: null });
  useAppStore.setState({ isDark: false });
  useGetPokemonTypes.mockReturnValue({
    data: { results: [{ name: "water", url: "example" }] },
    isError: false,
    isLoading: false,
    refetch: jest.fn(),
  });
});

it("validates the steps, saves a profile and restores it for editing", async () => {
  const screen = await render(React.createElement(TrainerScreen));
  await fireEvent.press(screen.getByText("Continue"));
  expect(await screen.findByText("Enter your full name.")).toBeTruthy();

  await fireEvent.changeText(screen.getByPlaceholderText("Eg. Ash Ketchum"), "Ash Ketchum");
  await fireEvent.changeText(screen.getByPlaceholderText("Your age"), "18");
  await fireEvent.changeText(screen.getByPlaceholderText("trainer@email.com"), "ash@example.com");
  await fireEvent.press(screen.getByText("Continue"));
  expect(await screen.findByText("Your preferences")).toBeTruthy();

  await fireEvent.press(screen.getByText("Review card"));
  expect(await screen.findByText("Select a department.")).toBeTruthy();
  await fireEvent(screen.getByLabelText("Department"), "valueChange", "15");
  await fireEvent(screen.getByLabelText("Province"), "valueChange", "1501");
  await fireEvent(screen.getByLabelText("District"), "valueChange", "150101");
  await fireEvent.press(screen.getByText("water"));
  await fireEvent.press(screen.getByText("Review card"));
  expect(await screen.findByText("Review your details")).toBeTruthy();

  await fireEvent.press(screen.getByText("Save card"));
  await waitFor(() => expect(useTrainerStore.getState().trainerProfile).toMatchObject({
    fullName: "Ash Ketchum",
    department: "15",
    province: "1501",
    district: "150101",
    favoriteType: "water",
  }));
  await fireEvent.press(await screen.findByText("Edit card"));
  expect(screen.getByDisplayValue("Ash Ketchum")).toBeTruthy();
});
