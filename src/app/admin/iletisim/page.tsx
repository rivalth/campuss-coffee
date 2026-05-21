"use client"

import { useEffect, useState } from "react"

const FIELDS = [
  { key: "address", label: "Adres", placeholder: "Üniversite Caddesi No: 42, Kampüs Mahallesi" },
  { key: "phone", label: "Telefon", placeholder: "+90 (555) 123 45 67" },
  { key: "email", label: "E-Posta", placeholder: "merhaba@campusscoffee.com" },
  { key: "hours", label: "Çalışma Saatleri", placeholder: "Hafta içi: 07:00 - 22:00 | Hafta sonu: 09:00 - 23:00" },
  { key: "instagram", label: "Instagram", placeholder: "@campusscoffee" },
]

export default function AdminIletisimPage() {
  const [values, setValues] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        const initial: Record<string, string> = {}
        for (const f of FIELDS) {
          initial[f.key] = data[f.key] || ""
        }
        setValues(initial)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setSuccess(false)

    await Promise.all(
      FIELDS.map((f) =>
        fetch("/api/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: f.key, value: values[f.key] || "" }),
        })
      )
    )

    setSaving(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="p-6 sm:p-10 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-[#1E1E1E]">
          İletişim Bilgileri
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">
          İletişim sayfasında görünecek bilgileri düzenleyin.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-3.5 bg-gray-100 rounded w-24 animate-pulse" />
                <div className="h-10 bg-gray-100 rounded-xl animate-pulse" />
              </div>
            ))}
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-5">
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl">
                İletişim bilgileri başarıyla kaydedildi.
              </div>
            )}

            {FIELDS.map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-[#1E1E1E] mb-1.5">
                  {field.label}
                </label>
                <input
                  type="text"
                  value={values[field.key] || ""}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, [field.key]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-[#1E1E1E] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/30 focus:border-[#4A7C59]"
                />
              </div>
            ))}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={saving}
                className="bg-[#4A7C59] hover:bg-[#3a6347] disabled:opacity-60 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition-colors"
              >
                {saving ? "Kaydediliyor..." : "Tüm Bilgileri Kaydet"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
