"use client"

import { useEffect, useState, useRef } from "react"

interface GalleryImage {
  id: string
  url: string
  caption: string | null
  order: number
}

export default function AdminGaleriPage() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [caption, setCaption] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function fetchImages() {
    const res = await fetch("/api/gallery")
    const data = await res.json()
    setImages(Array.isArray(data) ? data : [])
    setLoading(false)
  }

  useEffect(() => {
    fetchImages()
  }, [])

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || files.length === 0) return
    setUploading(true)

    for (const file of Array.from(files)) {
      const fd = new FormData()
      fd.append("file", file)
      const uploadRes = await fetch("/api/upload", { method: "POST", body: fd })
      const uploadData = await uploadRes.json()

      if (uploadData.url) {
        await fetch("/api/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: uploadData.url, caption: caption || null, order: 0 }),
        })
      }
    }

    setCaption("")
    if (fileInputRef.current) fileInputRef.current.value = ""
    await fetchImages()
    setUploading(false)
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu fotoğrafı silmek istediğinize emin misiniz?")) return
    await fetch(`/api/gallery/${id}`, { method: "DELETE" })
    fetchImages()
  }

  return (
    <div className="p-6 sm:p-10 max-w-5xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-[#1E1E1E]">Galeri Yönetimi</h1>
        <p className="text-sm text-[#6B7280] mt-1">{images.length} fotoğraf</p>
      </div>

      {/* Upload section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="font-serif text-lg font-semibold text-[#1E1E1E] mb-5">
          Yeni Fotoğraf Ekle
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
              Açıklama (isteğe bağlı)
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Fotoğraf açıklaması..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59]"
            />
          </div>

          <div
            className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center cursor-pointer hover:border-[#4A7C59]/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <span className="text-4xl block mb-3">🖼️</span>
            <p className="text-sm font-medium text-[#1E1E1E] mb-1">
              Fotoğraf seçmek için tıklayın
            </p>
            <p className="text-xs text-[#6B7280]">Birden fazla dosya seçebilirsiniz</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </div>

          {uploading && (
            <div className="bg-[#4A7C59]/10 text-[#4A7C59] text-sm px-4 py-3 rounded-xl">
              Fotoğraflar yükleniyor...
            </div>
          )}
        </div>
      </div>

      {/* Gallery grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-square bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center text-[#6B7280]">
          Henüz fotoğraf eklenmemiş.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((image) => (
            <div key={image.id} className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.url}
                alt={image.caption || "Galeri"}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                {image.caption && (
                  <p className="text-white text-xs text-center px-3 mb-3">
                    {image.caption}
                  </p>
                )}
                <button
                  onClick={() => handleDelete(image.id)}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-4 py-2 rounded-full transition-colors"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
