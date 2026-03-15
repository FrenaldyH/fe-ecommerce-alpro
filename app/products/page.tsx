"use client"

import { useState } from "react"
import { useProducts } from "@/hooks/useProducts"
import { ProductCard } from "@/components/product/ProductCard"
import { ProductCardSkeleton } from "@/components/product/ProductCardSkeleton"

export default function ProductsPage() {
  const { data, isLoading } = useProducts()

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [sort, setSort] = useState("default")

  const categories = ["all", ... new Set(data?.map((p) => p.category) ?? [])]

  const filtered = data
    ?.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    ?.filter((p) => category === "all" ? true : p.category === category)
    ?.sort((a, b) => {
      if (sort === "asc") return a.price - b.price
      else if (sort === "desc") return b.price - a.price
      return 0
    })

  if (isLoading)
    return (
      <div
        className="
        grid
        grid-cols-2
        md:grid-cols-3
        lg:grid-cols-5
        gap-6
        "
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )

  return (
    <div>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap gap-3 items-center">
        
        <div className="relative flex-1 min-w-[200px]">
          <span className="absolute left-3 top-2.5 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-lg pl-8 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white capitalize"
        >
          {categories.map((c) => (
            <option key={c} value={c} className="capitalize">
              {c === "all" ? "All Categories" : c}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
        >
          <option value="default">Sort: Default</option>
          <option value="asc">Harga: Termurah</option>
          <option value="desc">Harga: Termahal</option>
        </select>

        <span className="text-sm text-gray-400 ml-auto">
          {filtered?.length} produk ditemukan
        </span>

      </div>

      {filtered?.length === 0 ? (
        <div className="text-center mt-20 text-gray-400">
          <p className="text-4xl mb-2">🔍</p>
          <p className="text-lg font-medium">Produk tidak ditemukan</p>
          <p className="text-sm">Coba kata kunci atau kategori lain</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {filtered?.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

    </div>
  )
}