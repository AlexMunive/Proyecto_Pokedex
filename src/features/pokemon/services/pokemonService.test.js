const axios = require("axios");
const {
  getPokemonPage,
  getPokemonByType,
  getPokemonTypes,
  getPokemonDetail,
} = require("./pokemonService");

jest.mock("axios");

beforeEach(() => {
  axios.get.mockReset();
});

it("requests a paginated Pokémon list", async () => {
  const data = { count: 1, results: [{ name: "pikachu", url: "example" }] };
  axios.get.mockResolvedValue({ data });
  await expect(getPokemonPage(20, 10)).resolves.toEqual(data);
  expect(axios.get).toHaveBeenCalledWith("https://pokeapi.co/api/v2/pokemon", {
    params: { offset: 20, limit: 10 },
  });
});

it("encodes the selected type", async () => {
  const data = { pokemon: [] };
  axios.get.mockResolvedValue({ data });
  await expect(getPokemonByType("some type")).resolves.toEqual(data);
  expect(axios.get).toHaveBeenCalledWith("https://pokeapi.co/api/v2/type/some%20type");
});

it("requests available types", async () => {
  const data = { results: [{ name: "water", url: "example" }] };
  axios.get.mockResolvedValue({ data });
  await expect(getPokemonTypes()).resolves.toEqual(data);
  expect(axios.get).toHaveBeenCalledWith("https://pokeapi.co/api/v2/type");
});

it("normalizes the name when requesting details", async () => {
  const data = { name: "mr-mime" };
  axios.get.mockResolvedValue({ data });
  await expect(getPokemonDetail("MR-MIME")).resolves.toEqual(data);
  expect(axios.get).toHaveBeenCalledWith("https://pokeapi.co/api/v2/pokemon/mr-mime");
});

it("propagates API errors", async () => {
  const error = new Error("Network error");
  axios.get.mockRejectedValue(error);
  await expect(getPokemonTypes()).rejects.toBe(error);
});
