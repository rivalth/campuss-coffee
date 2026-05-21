import Image from "next/image"

interface MenuCardProps {
  name: string
  description?: string | null
  price: number
  category: string
  imageUrl?: string | null
  isAvailable: boolean
}

export default function MenuCard({
  name,
  description,
  price,
  category,
  imageUrl,
  isAvailable,
}: MenuCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-md ${
        !isAvailable ? "opacity-60" : ""
      }`}
    >
      {/* Image */}
      <div className="relative w-full h-44 bg-gradient-to-br from-[#4A7C59]/20 to-[#C9963A]/20">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-5xl">
            ☕
          </div>
        )}

        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm text-[#4A7C59] text-xs font-medium px-2.5 py-1 rounded-full">
          {category}
        </span>

        {/* Unavailable badge */}
        {!isAvailable && (
          <span className="absolute top-3 right-3 bg-[#1E1E1E]/80 text-white text-xs font-medium px-2.5 py-1 rounded-full">
            Mevcut Değil
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-base font-semibold text-[#1E1E1E] leading-tight">
            {name}
          </h3>
          <span className="shrink-0 bg-[#C9963A] text-white text-sm font-semibold px-2.5 py-0.5 rounded-full">
            {price.toFixed(0)}₺
          </span>
        </div>

        {description && (
          <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed flex-1">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
