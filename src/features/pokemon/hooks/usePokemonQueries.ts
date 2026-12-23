import { useQuery } from "@tanstack/react-query";
import { getPokemonByType, getPokemonDetail, getPokemonPage, getPokemonTypes } from "../services/pokemonService";

export const useGetPokemonPage = (offset: number, limit: number, enabled: boolean) => {
  const query = useQuery({
    queryKey: ["pokemon", "list", offset, limit],
    queryFn: () => getPokemonPage(offset, limit),
    enabled,
  });
  return query;
};

export const useGetPokemonByType = (type: string, enabled: boolean) => {
  const query = useQuery({
    queryKey: ["pokemon", "type", type],
    queryFn: () => getPokemonByType(type),
    enabled,
  });
  return query;
};

export const useGetPokemonTypes = () => {
  const query = useQuery({
    queryKey: ["pokemon", "types"],
    queryFn: getPokemonTypes,
  });
  return query;
};

export const useGetPokemonDetail = (name: string, enabled = true) => {
  const query = useQuery({
    queryKey: ["pokemon", "detail", name],
    queryFn: () => getPokemonDetail(name),
    enabled: enabled && Boolean(name),
  });
  return query;
};
