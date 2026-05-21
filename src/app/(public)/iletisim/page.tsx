import { prisma } from "@/lib/prisma"

async function getContactContent() {
  try {
    const entries = await prisma.siteContent.findMany()
    const content: Record<string, string> = {}
    for (const e of entries) {
      content[e.key] = e.value
    }
    return content
  } catch {
    return {}
  }
}

export default async function IletisimPage() {
  const content = await getContactContent()

  const address = content.address || "Üniversite Caddesi No: 42, Kampüs Mahallesi"
  const phone = content.phone || "+90 (555) 123 45 67"
  const email = content.email || "merhaba@campusscoffee.com"
  const hours = content.hours || "Hafta içi: 07:00 - 22:00 | Hafta sonu: 09:00 - 23:00"
  const instagram = content.instagram || "@campusscoffee"

  return (
    <>
      {/* Hero */}
      <section
        className="py-24 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1E1E1E 0%, #2d4a38 60%, #4A7C59 100%)",
        }}
      >
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <p className="text-[#C9963A] text-sm font-medium tracking-widest uppercase mb-2">
            Bize Ulaşın
          </p>
          <h1 className="font-serif text-5xl font-bold text-white mb-4">İletişim</h1>
          <p className="text-white/70">
            Sorularınız, önerileriniz veya rezervasyonlarınız için bizimle iletişime geçin.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-[#F9F6F0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact details card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[#1E1E1E] mb-8">
                İletişim Bilgileri
              </h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#4A7C59]/10 flex items-center justify-center shrink-0">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wide mb-1">
                      Adres
                    </p>
                    <p className="text-[#1E1E1E] font-medium">{address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#4A7C59]/10 flex items-center justify-center shrink-0">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wide mb-1">
                      Telefon
                    </p>
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-[#1E1E1E] font-medium hover:text-[#4A7C59] transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#4A7C59]/10 flex items-center justify-center shrink-0">
                    <span className="text-xl">✉️</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wide mb-1">
                      E-Posta
                    </p>
                    <a
                      href={`mailto:${email}`}
                      className="text-[#1E1E1E] font-medium hover:text-[#4A7C59] transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#4A7C59]/10 flex items-center justify-center shrink-0">
                    <span className="text-xl">🕐</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wide mb-1">
                      Çalışma Saatleri
                    </p>
                    <div>
                      {hours.split("|").map((h, i) => (
                        <p key={i} className="text-[#1E1E1E] font-medium">
                          {h.trim()}
                        </p>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#4A7C59]/10 flex items-center justify-center shrink-0">
                    <span className="text-xl">📸</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wide mb-1">
                      Instagram
                    </p>
                    <a
                      href={`https://instagram.com/${instagram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1E1E1E] font-medium hover:text-[#4A7C59] transition-colors"
                    >
                      {instagram}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map placeholder + CTA */}
            <div className="flex flex-col gap-6">
              <div className="flex-1 bg-gradient-to-br from-[#4A7C59]/20 to-[#C9963A]/20 rounded-3xl flex flex-col items-center justify-center p-8 text-center">
                <span className="text-6xl mb-4">🗺️</span>
                <h3 className="font-serif text-xl font-semibold text-[#1E1E1E] mb-2">
                  Bizi Bulmak Kolay
                </h3>
                <p className="text-[#6B7280] text-sm mb-6">{address}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#4A7C59] text-white font-medium px-6 py-3 rounded-full hover:bg-[#3a6347] transition-colors text-sm"
                >
                  Google Maps&apos;te Aç
                </a>
              </div>

              <div className="bg-[#1E1E1E] rounded-3xl p-6 text-center">
                <p className="text-white/70 text-sm mb-2">Sosyal Medya</p>
                <p className="font-serif text-2xl font-bold text-[#C9963A] mb-4">
                  {instagram}
                </p>
                <a
                  href={`https://instagram.com/${instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-2.5 rounded-full transition-colors text-sm"
                >
                  Takip Et
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
