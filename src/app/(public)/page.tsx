import Link from "next/link"
import { prisma } from "@/lib/prisma"
import MenuCard from "@/components/MenuCard"

async function getFeaturedItems() {
  try {
    return await prisma.menuItem.findMany({
      where: { isFeatured: true, isAvailable: true },
      orderBy: { order: "asc" },
      take: 6,
    })
  } catch {
    return []
  }
}

async function getGalleryImages() {
  try {
    return await prisma.galleryImage.findMany({
      orderBy: { order: "asc" },
      take: 6,
    })
  } catch {
    return []
  }
}

async function getSiteContent() {
  try {
    const entries = await prisma.siteContent.findMany()
    const content: Record<string, string> = {}
    for (const entry of entries) {
      content[entry.key] = entry.value
    }
    return content
  } catch {
    return {}
  }
}

export default async function HomePage() {
  const [featuredItems, galleryImages, siteContent] = await Promise.all([
    getFeaturedItems(),
    getGalleryImages(),
    getSiteContent(),
  ])

  const aboutText =
    siteContent.about_text ||
    "Campuss Coffee, öğrencilerin rahatça çalışabileceği, arkadaşlarıyla vakit geçirebileceği ve kaliteli kahvenin tadını çıkarabileceği bir buluşma noktasıdır."
  const address = siteContent.address || "Üniversite Caddesi No: 42, Kampüs Mahallesi"

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #1E1E1E 0%, #2d4a38 40%, #4A7C59 70%, #3a6347 100%)",
          }}
        />
        {/* Decorative circles */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 bg-[#C9963A] blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-10 bg-[#4A7C59] blur-2xl pointer-events-none" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-[#C9963A] text-sm font-medium tracking-widest uppercase mb-4">
            Hoş Geldiniz
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-6">
            Campuss Coffee
          </h1>
          <p className="text-xl sm:text-2xl text-white/80 mb-4 font-light">
            Kampüsün En Sıcak Köşesi
          </p>
          <p className="text-base text-white/60 mb-10 max-w-xl mx-auto leading-relaxed">
            Çalışmak, dinlenmek ve kaliteli kahvenin keyfini çıkarmak için
            mükemmel bir yer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="inline-block bg-[#C9963A] text-white font-medium px-8 py-3.5 rounded-full hover:bg-[#b8852f] transition-colors text-base"
            >
              Menüyü Keşfet
            </Link>
            <Link
              href="/hakkimizda"
              className="inline-block border-2 border-white/40 text-white font-medium px-8 py-3.5 rounded-full hover:border-white/80 hover:bg-white/10 transition-colors text-base"
            >
              Hakkımızda
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs tracking-wider">AŞAĞI KAYDIRIN</span>
          <div className="w-px h-8 bg-white/20 animate-pulse" />
        </div>
      </section>

      {/* Featured Menu Section */}
      {featuredItems.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <p className="text-[#C9963A] text-sm font-medium tracking-widest uppercase mb-2">
                Öne Çıkanlar
              </p>
              <h2 className="font-serif text-4xl font-bold text-[#1E1E1E]">
                Popüler Seçimler
              </h2>
              <p className="mt-3 text-[#6B7280] max-w-lg mx-auto">
                En çok tercih edilen lezzetlerimizi keşfedin.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map((item) => (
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
            <div className="text-center mt-10">
              <Link
                href="/menu"
                className="inline-block bg-[#4A7C59] text-white font-medium px-8 py-3 rounded-full hover:bg-[#3a6347] transition-colors"
              >
                Tüm Menüyü Gör
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* About Preview Section */}
      <section className="py-20 bg-[#F9F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#C9963A] text-sm font-medium tracking-widest uppercase mb-2">
                Biz Kimiz
              </p>
              <h2 className="font-serif text-4xl font-bold text-[#1E1E1E] mb-6">
                Hakkımızda
              </h2>
              <p className="text-[#6B7280] leading-relaxed text-base mb-8">
                {aboutText}
              </p>
              <Link
                href="/hakkimizda"
                className="inline-flex items-center gap-2 text-[#4A7C59] font-medium hover:text-[#3a6347] transition-colors"
              >
                Daha Fazla Oku
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Decorative element */}
            <div className="relative flex items-center justify-center">
              <div className="w-72 h-72 rounded-full bg-gradient-to-br from-[#4A7C59]/20 to-[#C9963A]/20 flex items-center justify-center">
                <div className="w-52 h-52 rounded-full bg-gradient-to-br from-[#4A7C59]/30 to-[#C9963A]/30 flex items-center justify-center">
                  <span className="text-8xl">☕</span>
                </div>
              </div>
              <div className="absolute top-4 right-8 bg-white rounded-2xl shadow-lg px-4 py-3">
                <p className="text-xs text-[#6B7280]">Günlük</p>
                <p className="font-serif text-lg font-bold text-[#4A7C59]">Taze Kahve</p>
              </div>
              <div className="absolute bottom-8 left-4 bg-white rounded-2xl shadow-lg px-4 py-3">
                <p className="text-xs text-[#6B7280]">Her zaman</p>
                <p className="font-serif text-lg font-bold text-[#C9963A]">Sıcak Atmosfer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      {galleryImages.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <p className="text-[#C9963A] text-sm font-medium tracking-widest uppercase mb-2">
                Fotoğraflar
              </p>
              <h2 className="font-serif text-4xl font-bold text-[#1E1E1E]">
                Galerimiz
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {galleryImages.map((image) => (
                <div
                  key={image.id}
                  className="aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-[#4A7C59]/20 to-[#C9963A]/20"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.url}
                    alt={image.caption || "Galeri"}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                href="/galeri"
                className="inline-block border-2 border-[#4A7C59] text-[#4A7C59] font-medium px-8 py-3 rounded-full hover:bg-[#4A7C59] hover:text-white transition-colors"
              >
                Tüm Galeriyi Gör
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Location CTA */}
      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1E1E1E 0%, #2d4a38 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00eiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#C9963A] text-sm font-medium tracking-widest uppercase mb-2">
            Bizi Bulun
          </p>
          <h2 className="font-serif text-4xl font-bold text-white mb-4">
            Bize Ulaşın
          </h2>
          <p className="text-white/70 text-lg mb-3">{address}</p>
          <p className="text-white/50 text-sm mb-10">
            {siteContent.hours || "Hafta içi: 07:00 - 22:00 | Hafta sonu: 09:00 - 23:00"}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#C9963A] text-white font-medium px-8 py-3.5 rounded-full hover:bg-[#b8852f] transition-colors"
            >
              Yol Tarifi Al
            </a>
            <Link
              href="/iletisim"
              className="inline-block border-2 border-white/40 text-white font-medium px-8 py-3.5 rounded-full hover:border-white/80 hover:bg-white/10 transition-colors"
            >
              İletişime Geç
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
