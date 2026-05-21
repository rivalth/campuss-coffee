import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#1E1E1E] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">☕</span>
              <span className="font-serif text-xl font-semibold text-[#4A7C59]">
                Campuss Coffee
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Öğrencilerin buluşma noktası. Kaliteli kahve, sıcak atmosfer ve
              üretken bir ortam için doğru adres.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#C9963A] mb-4">
              Hızlı Linkler
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Ana Sayfa" },
                { href: "/menu", label: "Menü" },
                { href: "/hakkimizda", label: "Hakkımızda" },
                { href: "/galeri", label: "Galeri" },
                { href: "/iletisim", label: "İletişim" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#4A7C59] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#C9963A] mb-4">
              İletişim
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span>Üniversite Caddesi No: 42, Kampüs Mahallesi</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>+90 (555) 123 45 67</span>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span>merhaba@campusscoffee.com</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📸</span>
                <span>@campusscoffee</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Campuss Coffee. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  )
}
