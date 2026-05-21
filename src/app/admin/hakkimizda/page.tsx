"use client"

import { useEffect, useState } from "react"

export default function AdminHakkimizdaPage() {
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        setText(data.about_text || "")
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setSuccess(false)

    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "about_text", value: text }),
    })

    setSaving(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="p-6 sm:p-10 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-[#1E1E1E]">
          Hakkımızda Sayfası
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Hakkımızda sayfasında görünecek metni düzenleyin.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        {loading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-100 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded" />
            <div className="h-4 bg-gray-100 rounded w-5/6" />
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-5">
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl">
                İçerik başarıyla kaydedildi.
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
                Hakkımızda Metni
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={12}
                placeholder="Hakkımızda sayfası için metin girin..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1E1E1E] focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59] resize-y leading-relaxed"
              />
              <p className="text-xs text-[#6B7280] mt-1">
                {text.length} karakter
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="bg-[#4A7C59] hover:bg-[#3a6347] disabled:opacity-60 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition-colors"
              >
                {saving ? "Kaydediliyor..." : "Kaydet"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
