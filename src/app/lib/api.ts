const API_BASE = "https://pokeapi.co/api/v2"

export async function fetchPokemonList(limit: number = 20) {
  const res = await fetch(`${API_BASE}/pokemon?limit=${limit}`)
  if (!res.ok) {
    throw new Error("Failed to fetch Pokémon list")
  }
  return res.json()
}

export async function fetchPokemonDetail(name: string) {
  const res = await fetch(`${API_BASE}/pokemon/${name}`)
  if (!res.ok) {
    throw new Error(`Failed to fetch details for Pokémon: ${name}`)
  }
  return res.json()
}
