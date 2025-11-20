import { fetchPokemonDetail } from "../../lib/api"
import Image from "next/image";
import Link from 'next/link';

export default async function PokemonDetailPage({ params }: { params: { id: string } }) {
  const pokemon = await fetchPokemonDetail(params.id);

  return (
    <div className="p-8">
      <h1 className="text-3xl capitalize">{pokemon.name}</h1>
      <Image
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        width={200}
        height={200}
        className="my-4"
      />
      <p>タイプ: {pokemon.types.map((t:any) => t.type.name).join(", ")}</p>
      <p>高さ: {pokemon.height}</p>
      <p>重さ: {pokemon.weight}</p>
      <Link href="/pokemon" className="text-sm text-blue-500 hover:underline">
        一覧へ戻る
      </Link>
    </div>
  )
}