"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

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

const CATEGORIES = [
  "Sıcak İçecekler",
  "Soğuk İçecekler",
  "Yiyecekler",
  "Tatlılar",
  "Kahvaltı",
  "Diğer",
]

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: CATEGORIES[0],
  imageUrl: "",
  isAvailable: true,
  isFeatured: false,
  order: "0",
}

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")

  async function fetchItems() {
    const res = await fetch("/api/menu")
    const data = await res.json()
    setItems(Array.isArray(data) ? data : [])
    setLoading(false)
  }

  useEffect(() => {
    fetchItems()
  }, [])

  function openNewForm() {
    setEditingId(null)
    setForm(emptyForm)
    setError("")
    setShowForm(true)
  }

  function openEditForm(item: MenuItem) {
    setEditingId(item.id)
    setForm({
      name: item.name,
      description: item.description || "",
      price: String(item.price),
      category: item.category,
      imageUrl: item.imageUrl || "",
      isAvailable: item.isAvailable,
      isFeatured: item.isFeatured,
      order: String(item.order),
    })
    setError("")
    setShowForm(true)
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append("file", file)
    const res = await fetch("/api/upload", { method: "POST", body: fd })
    const data = await res.json()
    if (data.url) {
      setForm((f) => ({ ...f, imageUrl: data.url }))
    }
    setUploading(false)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")

    const payload = {
      name: form.name,
      description: form.description || null,
      price: parseFloat(form.price),
      category: form.category,
      imageUrl: form.imageUrl || null,
      isAvailable: form.isAvailable,
      isFeatured: form.isFeatured,
      order: parseInt(form.order, 10),
    }

    try {
      if (editingId) {
        await fetch(`/api/menu/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      } else {
        await fetch("/api/menu", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      }
      setShowForm(false)
      fetchItems()
    } catch {
      setError("Bir hata oluştu. Lütfen tekrar deneyin.")
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`"${name}" ürününü silmek istediğinize emin misiniz?`)) return
    await fetch(`/api/menu/${id}`, { method: "DELETE" })
    fetchItems()
  }

  return (
    <div className="p-6 sm:p-10 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#1E1E1E]">
            Menü Yönetimi
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">{items.length} ürün listeleniyor</p>
        </div>
        <button
          onClick={openNewForm}
          className="bg-[#4A7C59] hover:bg-[#3a6347] text-white font-medium px-5 py-2.5 rounded-xl text-sm transition-colors"
        >
          + Yeni Ürün Ekle
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-semibold text-[#1E1E1E]">
              {editingId ? "Ürün Düzenle" : "Yeni Ürün Ekle"}
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="text-[#6B7280] hover:text-[#1E1E1E] transition-colors text-2xl leading-none"
            >
              ×
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
                Ürün Adı *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
                Fiyat (₺) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
                Kategori *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59] bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
                Sıralama
              </label>
              <input
                type="number"
                min="0"
                value={form.order}
                onChange={(e) => setForm((f) => ({ ...f, order: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
                Açıklama
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                rows={2}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59] resize-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
                Görsel
              </label>
              <div className="flex gap-3 items-start">
                <input
                  type="text"
                  placeholder="Görsel URL"
                  value={form.imageUrl}
                  onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59]"
                />
                <label className="shrink-0 cursor-pointer bg-gray-100 hover:bg-gray-200 text-[#1E1E1E] font-medium px-4 py-2.5 rounded-xl text-sm transition-colors">
                  {uploading ? "Yükleniyor..." : "Dosya Seç"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {form.imageUrl && (
                <div className="mt-2 w-20 h-20 rounded-lg overflow-hidden bg-gray-100 relative">
                  <Image
                    src={form.imageUrl}
                    alt="Önizleme"
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
              )}
            </div>

            <div className="sm:col-span-2 flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isAvailable}
                  onChange={(e) => setForm((f) => ({ ...f, isAvailable: e.target.checked }))}
                  className="w-4 h-4 rounded accent-[#4A7C59]"
                />
                <span className="text-sm text-[#1E1E1E]">Mevcut</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm((f) => ({ ...f, isFeatured: e.target.checked }))}
                  className="w-4 h-4 rounded accent-[#C9963A]"
                />
                <span className="text-sm text-[#1E1E1E]">Öne Çıkan</span>
              </label>
            </div>

            <div className="sm:col-span-2 flex gap-3 justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:text-[#1E1E1E] transition-colors"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-[#4A7C59] hover:bg-[#3a6347] disabled:opacity-60 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition-colors"
              >
                {saving ? "Kaydediliyor..." : editingId ? "Güncelle" : "Ekle"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-[#6B7280]">Yükleniyor...</div>
        ) : items.length === 0 ? (
          <div className="p-10 text-center text-[#6B7280]">
            Henüz ürün eklenmemiş.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="px-5 py-3.5 font-medium text-[#6B7280]">Ürün</th>
                  <th className="px-5 py-3.5 font-medium text-[#6B7280]">Kategori</th>
                  <th className="px-5 py-3.5 font-medium text-[#6B7280]">Fiyat</th>
                  <th className="px-5 py-3.5 font-medium text-[#6B7280]">Durum</th>
                  <th className="px-5 py-3.5 font-medium text-[#6B7280]">Öne Çıkan</th>
                  <th className="px-5 py-3.5 font-medium text-[#6B7280]">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {item.imageUrl ? (
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 relative shrink-0">
                            <Image
                              src={item.imageUrl}
                              alt={item.name}
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#4A7C59]/20 to-[#C9963A]/20 flex items-center justify-center shrink-0">
                            <span>☕</span>
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-[#1E1E1E]">{item.name}</p>
                          {item.description && (
                            <p className="text-xs text-[#6B7280] truncate max-w-xs">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#6B7280]">{item.category}</td>
                    <td className="px-5 py-4 font-medium text-[#1E1E1E]">
                      {item.price.toFixed(0)}₺
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                          item.isAvailable
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.isAvailable ? "Mevcut" : "Yok"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {item.isFeatured && (
                        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[#C9963A]/10 text-[#C9963A]">
                          Öne Çıkan
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditForm(item)}
                          className="px-3 py-1.5 rounded-lg bg-[#4A7C59]/10 text-[#4A7C59] hover:bg-[#4A7C59]/20 text-xs font-medium transition-colors"
                        >
                          Düzenle
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, item.name)}
                          className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-medium transition-colors"
                        >
                          Sil
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
