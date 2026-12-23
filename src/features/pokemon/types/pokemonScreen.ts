import { PokemonListItem } from "./pokemon";

export interface SearchForm {
  name: string;
  selectedType: string;
  submittedSearch: string;
}

export interface PokemonCardProps {
  item: Pick<PokemonListItem, "name">;
  onPress: (name: string) => void;
}

export interface PokemonTypeBadgeProps {
  name: string;
  textColor: string;
}

export interface PokemonFactProps {
  label: string;
  value: string;
  color: { text: string; muted: string };
}
