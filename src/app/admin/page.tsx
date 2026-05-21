import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

async function getStats() {
  const [menuCount, galleryCount] = await Promise.all([
    prisma.menuItem.count(),
    prisma.galleryImage.count(),
  ])
  return { menuCount, galleryCount }
}

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions)
  const stats = await getStats()

  return (
    <div className="p-6 sm:p-10 max-w-5xl">
      {/* Welcome */}
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-bold text-[#1E1E1E] mb-1">
          Hoş Geldiniz 👋
        </h1>
        <p className="text-[#6B7280] text-sm">
          {session?.user?.email} olarak giriş yaptınız.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-[#6B7280]">Menü Ürünleri</p>
            <div className="w-10 h-10 rounded-xl bg-[#4A7C59]/10 flex items-center justify-center">
              <span className="text-xl">🍽️</span>
            </div>
          </div>
          <p className="font-serif text-4xl font-bold text-[#1E1E1E]">
            {stats.menuCount}
          </p>
          <p className="text-xs text-[#6B7280] mt-1">Toplam ürün sayısı</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-[#6B7280]">Galeri Fotoğrafları</p>
            <div className="w-10 h-10 rounded-xl bg-[#C9963A]/10 flex items-center justify-center">
              <span className="text-xl">🖼️</span>
            </div>
          </div>
          <p className="font-serif text-4xl font-bold text-[#1E1E1E]">
            {stats.galleryCount}
          </p>
          <p className="text-xs text-[#6B7280] mt-1">Toplam fotoğraf sayısı</p>
        </div>
      </div>

      {/* Quick actions */}
      <h2 className="font-serif text-xl font-semibold text-[#1E1E1E] mb-5">
        Hızlı İşlemler
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { href: "/admin/menu", label: "Menü Yönetimi", icon: "🍽️", desc: "Ürün ekle / düzenle" },
          { href: "/admin/galeri", label: "Galeri", icon: "🖼️", desc: "Fotoğraf ekle / sil" },
          { href: "/admin/hakkimizda", label: "Hakkımızda", icon: "📝", desc: "İçerik düzenle" },
          { href: "/admin/iletisim", label: "İletişim", icon: "📞", desc: "Bilgileri güncelle" },
        ].map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-[#4A7C59]/30 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#4A7C59]/10 flex items-center justify-center mb-3 group-hover:bg-[#4A7C59]/20 transition-colors">
              <span className="text-2xl">{action.icon}</span>
            </div>
            <h3 className="font-medium text-[#1E1E1E] text-sm mb-0.5">{action.label}</h3>
            <p className="text-xs text-[#6B7280]">{action.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
