const React = require("react");
const { QueryClient, QueryClientProvider } = require("@tanstack/react-query");
const { renderHook, waitFor } = require("@testing-library/react-native");
const service = require("../services/pokemonService");
const {
  useGetPokemonPage,
  useGetPokemonByType,
  useGetPokemonDetail,
  useGetPokemonTypes,
} = require("./usePokemonQueries");

jest.mock("../services/pokemonService", () => ({
  getPokemonPage: jest.fn(),
  getPokemonByType: jest.fn(),
  getPokemonDetail: jest.fn(),
  getPokemonTypes: jest.fn(),
}));

function createWrapper() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  return ({ children }) => React.createElement(QueryClientProvider, { client }, children);
}

beforeEach(() => {
  jest.resetAllMocks();
});

it("loads a Pokémon page with its pagination arguments", async () => {
  service.getPokemonPage.mockResolvedValue({ results: [{ name: "pikachu" }] });
  const { result } = await renderHook(() => useGetPokemonPage(20, 10, true), { wrapper: createWrapper() });
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(service.getPokemonPage).toHaveBeenCalledWith(20, 10);
  expect(result.current.data.results[0].name).toBe("pikachu");
});

it("does not fetch a disabled type query", async () => {
  const { result } = await renderHook(() => useGetPokemonByType("water", false), { wrapper: createWrapper() });
  expect(result.current.fetchStatus).toBe("idle");
  expect(service.getPokemonByType).not.toHaveBeenCalled();
});

it("loads Pokémon by type when enabled", async () => {
  service.getPokemonByType.mockResolvedValue({ pokemon: [] });
  const { result } = await renderHook(() => useGetPokemonByType("water", true), { wrapper: createWrapper() });
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(service.getPokemonByType).toHaveBeenCalledWith("water");
});

it("loads available Pokémon types", async () => {
  service.getPokemonTypes.mockResolvedValue({ results: [{ name: "water" }] });
  const { result } = await renderHook(() => useGetPokemonTypes(), { wrapper: createWrapper() });
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data.results[0].name).toBe("water");
});

it("does not fetch details for an empty name", async () => {
  const { result } = await renderHook(() => useGetPokemonDetail(""), { wrapper: createWrapper() });
  expect(result.current.fetchStatus).toBe("idle");
  expect(service.getPokemonDetail).not.toHaveBeenCalled();
});

it("exposes errors from a details request", async () => {
  service.getPokemonDetail.mockRejectedValue(new Error("Network error"));
  const { result } = await renderHook(() => useGetPokemonDetail("pikachu"), { wrapper: createWrapper() });
  await waitFor(() => expect(result.current.isError).toBe(true));
  expect(result.current.error.message).toBe("Network error");
});
