"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import PokemonCard from "./PokemonCard"

type Pokemon = {
  name: string;
  url: string;
}

const ITEMS_PER_PAGE = 20;

export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
  const [query, setQuery] = useState("")
  const [sortOrder, setSortOrder] = useState<"" | "asc" | "desc">("")
  const [page, setPage] = useState(1);

  const filteredAndSorted = useMemo(() => {
    const filteredPokemons = pokemons.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(query.toLowerCase())
    );

    if (sortOrder === "") {
      return filteredPokemons;
    }

    return filteredPokemons.sort((a, b) => {
      if (sortOrder === "asc") return a.name.localeCompare(b.name)
      else return b.name.localeCompare(a.name)
    })
  }, [pokemons, query, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE));
  const paginated = filteredAndSorted.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handlePrev = () => setPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setPage((p) => Math.min(p + 1, totalPages));

  return (
    <div>
      <input
        type="text"
        placeholder="ポケモンの名前で検索"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setPage(1)
        }}
        className="border px-3 py-2 rounded w-full mb-4"
      />

      <div>
        <label className="mr-2">並び替え:</label>
        <select
          value={sortOrder}
          onChange={(e) => {
            const value = e.target.value as "" | "asc" | "desc";
            setSortOrder(value);
            setPage(1);
          }}
          className="border px-2 py-1 rounded mb-4"
        >
          <option value="">選択してください</option>
          <option value="asc">名前昇順</option>
          <option value="desc">名前降順</option>
        </select>
      </div>

      { paginated.length === 0 ? 
        <p className="text-center">該当するポケモンが見つかりません。</p>
        : (
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {paginated.map((pokemon) => {
              const id = pokemon.url.split("/").slice(-2, -1)[0];
              const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

              return (
                <li key={pokemon.name}>
                  <Link href={`/pokemon/${id}`} className='hover:border hover:border-blue-500 rounded-lg block p-4'>
                    <PokemonCard name={pokemon.name} imageUrl={imageUrl} />
                  </Link>
                </li>
              );
            })}
          </ul>
        )
      }

      {filteredAndSorted.length > 0 && (
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={handlePrev}
            disabled={page === 1}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
          >
            前へ
          </button>
          <span>{page} / {totalPages}</span>
          <button
            onClick={handleNext}
            disabled={page === totalPages}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
          >
            次へ
          </button>
        </div>
      )}
    </div>
  )
}