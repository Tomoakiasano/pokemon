import { fetchPokemonList } from './lib/api';
import PokemonList from './components/PokemonList';
import { type PokemonListResponse } from './lib/types';

type SearchProps = {
  searchParams?: { name?: string };
}

export default async function Page({ searchParams }: SearchProps) {
  const data: PokemonListResponse = await fetchPokemonList(1000);

  return (
    <div className='p-4'>
      <PokemonList pokemons={data.results} />
    </div>
  )
}