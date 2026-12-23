const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const PersonalDetailsStep = require("./PersonalDetailsStep").default;

it("updates each field and revalidates fields with existing errors", async () => {
  const setValue = jest.fn();
  const screen = await render(React.createElement(PersonalDetailsStep, {
    values: { fullName: "", age: "", email: "" },
    errors: { age: { message: "Invalid age" } },
    setValue,
    colors: lightColors,
  }));
  expect(screen.getByText("Invalid age")).toBeTruthy();
  await fireEvent.changeText(screen.getByLabelText("Full name"), "Ash");
  await fireEvent.changeText(screen.getByLabelText("Age"), "18");
  await fireEvent.changeText(screen.getByLabelText("Email"), "ash@example.com");
  expect(setValue).toHaveBeenCalledWith("fullName", "Ash", { shouldValidate: false });
  expect(setValue).toHaveBeenCalledWith("age", "18", { shouldValidate: true });
  expect(setValue).toHaveBeenCalledWith("email", "ash@example.com", { shouldValidate: false });
});
