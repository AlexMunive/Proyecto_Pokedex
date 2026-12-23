const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const { useGetPokemonTypes } = require("../../pokemon/hooks/usePokemonQueries");
const PreferencesStep = require("./PreferencesStep").default;

jest.mock("../../pokemon/hooks/usePokemonQueries", () => ({
  useGetPokemonTypes: jest.fn(),
}));

jest.mock("@react-native-picker/picker", () => {
  const React = require("react");
  const { Text, View } = require("react-native");
  const Picker = (props) => React.createElement(View, props, props.children);
  Picker.Item = ({ label }) => React.createElement(Text, null, label);
  return { Picker };
});

const initialValues = {
  department: "",
  province: "",
  district: "",
  favoriteType: "",
};

beforeEach(() => {
  jest.clearAllMocks();
  useGetPokemonTypes.mockReturnValue({
    data: { results: [{ name: "water" }] },
    isError: false,
    isLoading: false,
    refetch: jest.fn(),
  });
});

it("disables dependent locations and clears them when the department changes", async () => {
  const setValue = jest.fn();
  const screen = await render(React.createElement(PreferencesStep, {
    values: initialValues, errors: {}, setValue, colors: lightColors,
  }));
  expect(screen.getByLabelText("Province").props.accessibilityState.disabled).toBe(true);
  expect(screen.getByLabelText("District").props.accessibilityState.disabled).toBe(true);
  await fireEvent(screen.getByLabelText("Department"), "valueChange", "15");
  expect(setValue).toHaveBeenCalledWith("province", "");
  expect(setValue).toHaveBeenCalledWith("district", "");
  expect(setValue).toHaveBeenCalledWith("department", "15", { shouldValidate: false });
});

it("filters locations and clears the district when the province changes", async () => {
  const setValue = jest.fn();
  const screen = await render(React.createElement(PreferencesStep, {
    values: { ...initialValues, department: "15", province: "1501", district: "150101" },
    errors: {},
    setValue,
    colors: lightColors,
  }));
  expect(screen.getByLabelText("Province").props.accessibilityState.disabled).toBe(false);
  expect(screen.getByLabelText("District").props.accessibilityState.disabled).toBe(false);
  expect(screen.getByText("MIRAFLORES")).toBeTruthy();
  expect(screen.queryByText("CHACHAPOYAS")).toBeNull();
  await fireEvent(screen.getByLabelText("Province"), "valueChange", "1502");
  expect(setValue).toHaveBeenCalledWith("district", "");
  expect(setValue).toHaveBeenCalledWith("province", "1502", { shouldValidate: false });
  await fireEvent.press(screen.getByText("water"));
  expect(setValue).toHaveBeenCalledWith("favoriteType", "water", { shouldValidate: true });
});

it("shows loading state while Pokémon types are requested", async () => {
  useGetPokemonTypes.mockReturnValue({ isLoading: true, isError: false });
  const screen = await render(React.createElement(PreferencesStep, {
    values: initialValues, errors: {}, setValue: jest.fn(), colors: lightColors,
  }));
  expect(screen.getByText("Loading Pokémon types...")).toBeTruthy();
});

it.each([
  [{ isError: true, isLoading: false }, "Failed to load Pokémon types."],
  [{ data: { results: [] }, isError: false, isLoading: false }, "No Pokémon types available."],
])("offers a retry when Pokémon types are unavailable", async (query, message) => {
  const refetch = jest.fn();
  useGetPokemonTypes.mockReturnValue({ ...query, refetch });
  const screen = await render(React.createElement(PreferencesStep, {
    values: initialValues, errors: {}, setValue: jest.fn(), colors: lightColors,
  }));
  expect(screen.getByText(message)).toBeTruthy();
  await fireEvent.press(screen.getByText("Try again"));
  expect(refetch).toHaveBeenCalledTimes(1);
});
