
"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import List from './List';

export default function Page() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [page, setPage] = useState(Number(searchParams.get('page') || '1'));
  const [sort, setSort] = useState(searchParams.get("sort") || "");
  const [name, setName] = useState(searchParams.get("name") || "");

  useEffect(() => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page))
    if (sort !== "") params.set("sort", sort)
    if (name) params.set("name", name)
    router.replace(`/pokemon?${params.toString()}`)
  }, [page, sort, name, router])

  return (
    <div className='p-4 space-y-4'>
      <h1 className='text-xl font-bold'>ポケモン一覧</h1>

      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ポケモンの名前で検索"
          className="border px-3 py-2 rounded w-full mb-4"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border px-2 py-1 rounded mb-4"
        >
          <option value="">すべて</option>
          <option value="asc">昇順</option>
          <option value="desc">降順</option>
        </select>
      </div>

      <List page={page} sort={sort} name={name} />

      <div className="flex justify-center gap-4 mt-4">
        <button
          onClick={() => setPage((page) => Math.max(1, page - 1))}
          disabled={page === 1}
          className='border px-3 py-1 rounded disabled:opacity-50'
        >
          前のページ
        </button>
        <span>ページ {page}</span>
        <button
          onClick={() => setPage((page) => page + 1)}
          className='border px-3 py-1 rounded'
        >
          次のページ
        </button>
      </div>
    </div>
  )
}