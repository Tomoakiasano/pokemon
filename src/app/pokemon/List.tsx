
"use client";

import useSWR from "swr";
import { fetcher } from "../lib/fetcher";

export default function PokemonList({
  page,
  sort,
  name,
}: {
  page: number
  sort: string
  name: string
}) {
  const  limit = 30
  const offset = (page - 1) * limit

  // 同じURLなら再利用される
  const { data, isLoading, error } = useSWR(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}&name=${name}&sort=${sort}`,
    fetcher
  )

  if (isLoading) return <div>読み込み中。。。</div>
  if (error) return <div>エラーが発生しました</div>

  let results = data.results as { name: string; url: string }[]

  if (name) {
    results = results.filter((pokemon) => pokemon.name.toLowerCase().includes(name.toLowerCase()))
  }

  if (sort === "desc") {
    results = [...results].reverse()
  }

  return (
    <ul className="grid grid-cols-4  gap-1">
      {results.map((pokemon) => {
        const id = pokemon.url.split("/").slice(-2, -1)[0];
        const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

        return (
          <li key={pokemon.name}>
            <a href={`pokemon/${id}`}>{pokemon.name}</a>
            <img src={imageUrl} alt={pokemon.name} />
          </li>
        );
      })}
    </ul>
  )
}
