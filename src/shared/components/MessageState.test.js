const React = require("react");
const { render, fireEvent } = require("@testing-library/react-native");
const MessageState = require("./MessageState").default;

it("shows a loading message without a retry button", async () => {
  const screen = await render(React.createElement(MessageState, {
    message: "Loading Pokémon…",
    loading: true,
  }));
  expect(screen.getByText("Loading Pokémon…")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
});

it("allows retrying after an error", async () => {
  const onRetry = jest.fn();
  const screen = await render(React.createElement(MessageState, {
    message: "Could not load data.",
    onRetry,
  }));
  expect(screen.getByText("Could not load data.")).toBeTruthy();
  await fireEvent.press(screen.getByRole("button", { name: "Try again" }));
  expect(onRetry).toHaveBeenCalledTimes(1);
});
