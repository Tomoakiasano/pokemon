export type PokemonSummary = {
  name: string;
  url: string;
}

export type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonSummary[];
}

export type PokemonDetail = {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  types: { type: { name: string } }[];
  weight: number;
  height: number;
};