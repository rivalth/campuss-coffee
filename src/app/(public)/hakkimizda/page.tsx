import { prisma } from "@/lib/prisma"

async function getAboutText() {
  try {
    const entry = await prisma.siteContent.findUnique({ where: { key: "about_text" } })
    return entry?.value || ""
  } catch {
    return ""
  }
}

export default async function HakkimizdaPage() {
  const aboutText = await getAboutText()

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
            Bizi Tanıyın
          </p>
          <h1 className="font-serif text-5xl font-bold text-white mb-4">
            Hakkımızda
          </h1>
          <p className="text-white/70">
            Bir fincan kahvenin ötesinde, bir topluluk yaratıyoruz.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-[#F9F6F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#4A7C59]/10 flex items-center justify-center">
                <span className="text-2xl">☕</span>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1E1E1E]">
                  Hikayemiz
                </h2>
                <p className="text-sm text-[#6B7280]">Campuss Coffee</p>
              </div>
            </div>

            {aboutText ? (
              <div className="prose prose-lg max-w-none">
                {aboutText.split("\n").map((paragraph, i) => (
                  <p key={i} className="text-[#6B7280] leading-relaxed text-base mb-4 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-[#6B7280] leading-relaxed">
                Hakkımızda bilgisi yakında eklenecek.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1E1E1E]">
              Değerlerimiz
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: "🌱",
                title: "Kalite",
                desc: "Her içeceğimizde en taze ve kaliteli malzemeleri kullanıyoruz.",
              },
              {
                icon: "❤️",
                title: "Sıcaklık",
                desc: "Her müşterimize ev sıcaklığında bir deneyim sunmayı hedefliyoruz.",
              },
              {
                icon: "🎓",
                title: "Topluluk",
                desc: "Öğrencilerin buluşma ve çalışma merkezi olmaktan gurur duyuyoruz.",
              },
            ].map((value) => (
              <div key={value.title} className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-[#4A7C59]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">{value.icon}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#1E1E1E] mb-2">
                  {value.title}
                </h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F9F6F0]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#1E1E1E] mb-4">
            Bizi Ziyaret Edin
          </h2>
          <p className="text-[#6B7280] mb-8">
            Sizi aramızda görmekten mutluluk duyarız. Bir kahve içmeye davetlisiniz.
          </p>
          <a
            href="/iletisim"
            className="inline-block bg-[#4A7C59] text-white font-medium px-8 py-3.5 rounded-full hover:bg-[#3a6347] transition-colors"
          >
            İletişime Geç
          </a>
        </div>
      </section>
    </>
  )
}
