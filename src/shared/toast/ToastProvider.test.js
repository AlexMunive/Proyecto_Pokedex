const React = require("react");
const { Pressable, Text } = require("react-native");
const { QueryClient, QueryClientProvider } = require("@tanstack/react-query");
const { render, fireEvent, act } = require("@testing-library/react-native");
const { ToastProvider } = require("./ToastProvider");
const { useToast } = require("./useToast");

function ToastButton() {
  const { showToast } = useToast();
  return React.createElement(Pressable, { onPress: () => showToast("Saved") }, React.createElement(Text, null, "Show"));
}

function withProvider(client) {
  return React.createElement(QueryClientProvider, { client },
    React.createElement(ToastProvider, null, React.createElement(ToastButton)),
  );
}

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

it("shows a toast and dismisses it after the timeout", async () => {
  const client = new QueryClient();
  const screen = await render(withProvider(client));
  await fireEvent.press(screen.getByText("Show"));
  expect(screen.getByText("Saved")).toBeTruthy();
  await act(() => jest.advanceTimersByTime(3500));
  expect(screen.queryByText("Saved")).toBeNull();
});

it("restarts the timer when another toast is shown", async () => {
  const client = new QueryClient();
  const screen = await render(withProvider(client));
  await fireEvent.press(screen.getByText("Show"));
  await act(() => jest.advanceTimersByTime(2000));
  await fireEvent.press(screen.getByText("Show"));
  await act(() => jest.advanceTimersByTime(2000));
  expect(screen.getByText("Saved")).toBeTruthy();
  await act(() => jest.advanceTimersByTime(1500));
  expect(screen.queryByText("Saved")).toBeNull();
});

it("shows errors for general queries but not Pokémon detail queries", async () => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const screen = await render(withProvider(client));
  await act(async () => {
    await expect(client.fetchQuery({
      queryKey: ["pokemon", "detail", "missing"],
      queryFn: () => Promise.reject(new Error("not found")),
    })).rejects.toThrow("not found");
  });
  expect(screen.queryByText("No se pudieron cargar los datos. Revisa tu conexión e inténtalo de nuevo.")).toBeNull();

  await act(async () => {
    await expect(client.fetchQuery({
      queryKey: ["pokemon", "list"],
      queryFn: () => Promise.reject(new Error("offline")),
    })).rejects.toThrow("offline");
  });
  expect(screen.getByText("No se pudieron cargar los datos. Revisa tu conexión e inténtalo de nuevo.")).toBeTruthy();
});
