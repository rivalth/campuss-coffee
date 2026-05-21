import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const images = await prisma.galleryImage.findMany({
      orderBy: { order: "asc" },
    })
    return NextResponse.json(images)
  } catch (error) {
    console.error("GET /api/gallery error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const data = await req.json()
    const image = await prisma.galleryImage.create({ data })
    return NextResponse.json(image)
  } catch (error) {
    console.error("POST /api/gallery error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
