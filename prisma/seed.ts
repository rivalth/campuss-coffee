import { PrismaClient } from "../src/generated/prisma/client"
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3"
import bcrypt from "bcryptjs"
import path from "path"

const rawUrl = process.env.DATABASE_URL ?? "file:./dev.db"
const dbPath = rawUrl.replace("file:", "")
const resolvedPath = path.isAbsolute(dbPath)
  ? dbPath
  : path.join(process.cwd(), dbPath)
const adapter = new PrismaBetterSqlite3({ url: resolvedPath })
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const prisma: PrismaClient = new (PrismaClient as any)({ adapter })

async function main() {
  console.log("Seeding database...")

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12)
  const admin = await prisma.adminUser.upsert({
    where: { email: "admin@campusscoffee.com" },
    update: {},
    create: {
      email: "admin@campusscoffee.com",
      password: hashedPassword,
    },
  })
  console.log("Admin user created:", admin.email)

  // Create menu items
  const menuItems = [
    // Sıcak İçecekler
    {
      name: "Espresso",
      description: "Yoğun ve aromatik, saf kahve deneyimi.",
      price: 25,
      category: "Sıcak İçecekler",
      isAvailable: true,
      isFeatured: true,
      order: 1,
    },
    {
      name: "Cappuccino",
      description: "Espresso, buharla ısıtılmış süt ve yoğun köpükten oluşan klasik İtalyan kahvesi.",
      price: 45,
      category: "Sıcak İçecekler",
      isAvailable: true,
      isFeatured: true,
      order: 2,
    },
    {
      name: "Latte",
      description: "Kremsi süt ve espresso ile hazırlanan günlük kahveniz.",
      price: 45,
      category: "Sıcak İçecekler",
      isAvailable: true,
      isFeatured: false,
      order: 3,
    },
    {
      name: "Türk Kahvesi",
      description: "Geleneksel yöntemle pişirilen, köpüklü Türk kahvesi.",
      price: 35,
      category: "Sıcak İçecekler",
      isAvailable: true,
      isFeatured: true,
      order: 4,
    },
    // Soğuk İçecekler
    {
      name: "Cold Brew",
      description: "12 saat soğuk demlenmiş, pürüzsüz ve yoğun kahve.",
      price: 55,
      category: "Soğuk İçecekler",
      isAvailable: true,
      isFeatured: true,
      order: 1,
    },
    {
      name: "Frappe",
      description: "Buzlu, köpüklü ve serinletici kahve içeceği.",
      price: 55,
      category: "Soğuk İçecekler",
      isAvailable: true,
      isFeatured: false,
      order: 2,
    },
    {
      name: "Limonata",
      description: "Taze sıkılmış limon ile hazırlanan serinletici içecek.",
      price: 40,
      category: "Soğuk İçecekler",
      isAvailable: true,
      isFeatured: false,
      order: 3,
    },
    // Yiyecekler
    {
      name: "Avokado Toast",
      description: "Ekşi maya ekmeği üzerine taze avokado, cherry domates ve kırmızı pul biber.",
      price: 85,
      category: "Yiyecekler",
      isAvailable: true,
      isFeatured: true,
      order: 1,
    },
    {
      name: "Granola Bowl",
      description: "Yoğurt, ev yapımı granola, taze mevsim meyveleri ve bal ile.",
      price: 75,
      category: "Yiyecekler",
      isAvailable: true,
      isFeatured: false,
      order: 2,
    },
    {
      name: "Cheesecake",
      description: "Ev yapımı, krem peynirli New York cheesecake, taze meyveli sos ile.",
      price: 65,
      category: "Yiyecekler",
      isAvailable: true,
      isFeatured: true,
      order: 3,
    },
  ]

  for (const item of menuItems) {
    await prisma.menuItem.upsert({
      where: { id: `seed-${item.name.toLowerCase().replace(/\s+/g, "-")}` },
      update: item,
      create: {
        id: `seed-${item.name.toLowerCase().replace(/\s+/g, "-")}`,
        ...item,
      },
    })
  }
  console.log("Menu items created:", menuItems.length)

  // Create site content
  const siteContent = [
    {
      key: "about_text",
      value:
        "Campuss Coffee, öğrencilerin rahatça çalışabileceği, arkadaşlarıyla vakit geçirebileceği ve kaliteli kahvenin tadını çıkarabileceği bir buluşma noktasıdır. Misyonumuz, her ziyaretçimize sıcak bir atmosfer ve özenle hazırlanmış içecekler sunmaktır.",
    },
    {
      key: "address",
      value: "Üniversite Caddesi No: 42, Kampüs Mahallesi",
    },
    {
      key: "phone",
      value: "+90 (555) 123 45 67",
    },
    {
      key: "email",
      value: "merhaba@campusscoffee.com",
    },
    {
      key: "hours",
      value: "Hafta içi: 07:00 - 22:00 | Hafta sonu: 09:00 - 23:00",
    },
    {
      key: "instagram",
      value: "@campusscoffee",
    },
  ]

  for (const content of siteContent) {
    await prisma.siteContent.upsert({
      where: { key: content.key },
      update: { value: content.value },
      create: content,
    })
  }
  console.log("Site content created:", siteContent.length, "entries")

  console.log("Seeding complete!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
