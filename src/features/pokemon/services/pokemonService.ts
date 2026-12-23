import axios from "axios";
import {
  PokemonDetail,
  PokemonListItem,
  PokemonListResponse,
  PokemonTypeListResponse,
  PokemonTypeResponse,
} from "../types/pokemon";

const API_URL = "https://pokeapi.co/api/v2";

export const getPokemonPage = async (offset: number, limit: number): Promise<PokemonListResponse> => {
  const response = await axios.get<PokemonListResponse>(`${API_URL}/pokemon`, {
    params: { offset, limit },
  });

  return response.data;
};

export const getPokemonByType = async (type: string): Promise<PokemonTypeResponse> => {
  const response = await axios.get<PokemonTypeResponse>(`${API_URL}/type/${encodeURIComponent(type)}`);

  return response.data;
};

export const getPokemonTypes = async (): Promise<PokemonTypeListResponse> => {
  const response = await axios.get<PokemonTypeListResponse>(`${API_URL}/type`);

  return response.data;
};

export const getPokemonDetail = async (name: string): Promise<PokemonDetail> => {
  const response = await axios.get<PokemonDetail>(`${API_URL}/pokemon/${encodeURIComponent(name.toLowerCase())}`);

  return response.data;
};
