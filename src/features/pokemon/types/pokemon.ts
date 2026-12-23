export interface NamedResource {
  name: string;
  url: string;
}

export interface PokemonListItem extends NamedResource {}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonTypeResponse {
  pokemon: Array<{ pokemon: PokemonListItem; slot: number }>;
}

export interface PokemonStat {
  base_stat: number;
  stat: NamedResource;
}

export interface PokemonTypeSlot {
  slot: number;
  type: NamedResource;
}

export interface PokemonAbilitySlot {
  ability: NamedResource;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonMoveSlot {
  move: NamedResource;
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: PokemonTypeSlot[];
  abilities: PokemonAbilitySlot[];
  stats: PokemonStat[];
  moves: PokemonMoveSlot[];
}

export interface PokemonTypeListResponse {
  results: NamedResource[];
}
