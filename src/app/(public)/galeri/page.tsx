import { prisma } from "@/lib/prisma"
import GalleryGrid from "@/components/GalleryGrid"

async function getGalleryImages() {
  try {
    return await prisma.galleryImage.findMany({
      orderBy: { order: "asc" },
    })
  } catch {
    return []
  }
}

export default async function GaleriPage() {
  const images = await getGalleryImages()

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
            Anlara Göz Atın
          </p>
          <h1 className="font-serif text-5xl font-bold text-white mb-4">Galeri</h1>
          <p className="text-white/70">
            Campuss Coffee&apos;nin sıcak atmosferinden kareler.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-[#F9F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <GalleryGrid images={images} />
        </div>
      </section>
    </>
  )
}
