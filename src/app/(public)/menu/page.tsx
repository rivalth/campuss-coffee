"use client"

import { useEffect, useState } from "react"
import MenuCard from "@/components/MenuCard"

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  category: string
  imageUrl: string | null
  isAvailable: boolean
  isFeatured: boolean
  order: number
}

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [activeCategory, setActiveCategory] = useState<string>("Tümü")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/menu")
      .then((r) => r.json())
      .then((data) => {
        setItems(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const availableItems = items.filter((i) => i.isAvailable)
  const categories = ["Tümü", ...Array.from(new Set(availableItems.map((i) => i.category)))]

  const filtered =
    activeCategory === "Tümü"
      ? availableItems
      : availableItems.filter((i) => i.category === activeCategory)

  return (
    <>
      {/* Header */}
      <section
        className="py-20 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1E1E1E 0%, #2d4a38 60%, #4A7C59 100%)",
        }}
      >
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <p className="text-[#C9963A] text-sm font-medium tracking-widest uppercase mb-2">
            Ne İçmek İstersiniz?
          </p>
          <h1 className="font-serif text-5xl font-bold text-white mb-4">Menümüz</h1>
          <p className="text-white/70">
            Özenle seçilmiş malzemelerle hazırlanan içecek ve yiyeceklerimizi keşfedin.
          </p>
        </div>
      </section>

      {/* Category tabs */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-[#4A7C59] text-white"
                  : "bg-gray-100 text-[#6B7280] hover:bg-[#4A7C59]/10 hover:text-[#4A7C59]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Items grid */}
      <section className="py-12 bg-[#F9F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl h-64 animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#6B7280] text-lg">Bu kategoride ürün bulunamadı.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <MenuCard
                  key={item.id}
                  name={item.name}
                  description={item.description}
                  price={item.price}
                  category={item.category}
                  imageUrl={item.imageUrl}
                  isAvailable={item.isAvailable}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
