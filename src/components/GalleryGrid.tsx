interface GalleryImage {
  id: string
  url: string
  caption?: string | null
  order: number
}

interface GalleryGridProps {
  images: GalleryImage[]
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  if (images.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-[#6B7280] text-lg">Henüz fotoğraf eklenmemiş.</p>
      </div>
    )
  }

  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
      {images.map((image) => (
        <div
          key={image.id}
          className="break-inside-avoid overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="relative bg-gradient-to-br from-[#4A7C59]/20 to-[#C9963A]/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.url}
              alt={image.caption || "Galeri fotoğrafı"}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
          {image.caption && (
            <div className="bg-white px-3 py-2">
              <p className="text-sm text-[#6B7280]">{image.caption}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
