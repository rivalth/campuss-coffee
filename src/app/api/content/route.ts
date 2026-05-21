import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const entries = await prisma.siteContent.findMany()
    const content: Record<string, string> = {}
    for (const entry of entries) {
      content[entry.key] = entry.value
    }
    return NextResponse.json(content)
  } catch (error) {
    console.error("GET /api/content error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const { key, value } = await req.json()
    if (!key) return NextResponse.json({ error: "Key is required" }, { status: 400 })

    const entry = await prisma.siteContent.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    })
    return NextResponse.json(entry)
  } catch (error) {
    console.error("PUT /api/content error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
