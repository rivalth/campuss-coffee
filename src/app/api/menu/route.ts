import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const items = await prisma.menuItem.findMany({
      orderBy: [{ category: "asc" }, { order: "asc" }],
    })
    return NextResponse.json(items)
  } catch (error) {
    console.error("GET /api/menu error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const data = await req.json()
    const item = await prisma.menuItem.create({ data })
    return NextResponse.json(item)
  } catch (error) {
    console.error("POST /api/menu error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
