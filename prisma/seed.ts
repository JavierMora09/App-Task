import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const { Pool } = pg

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL no está definida en el archivo .env')
}

const pool = new Pool({
  connectionString,
})

const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  // 1. Limpiar datos existentes (En orden inverso por las relaciones)
  await prisma.task.deleteMany()
  await prisma.column.deleteMany()
  await prisma.project.deleteMany()

  console.log('Creando proyectos de prueba...')

  // 2. PROYECTO 1: Portafolio Fullstack
  const project1 = await prisma.project.create({
    data: {
      name: "Portafolio Fullstack",
      description: "Mi sitio personal con React y Node.js",
      columns: {
        create: [
          {
            title: "Por hacer",
            order: 1,
            tasks: {
              create: [
                { title: "Configurar Prisma 7", priority: "Alta" },
                { title: "Diseñar UI en Tailwind", priority: "Media" }
              ]
            }
          },
          {
            title: "En progreso",
            order: 2,
            tasks: {
              create: [
                { title: "Refactorizar Sidebar", priority: "Alta" }
              ]
            }
          },
          {
            title: "Hecho",
            order: 3,
            tasks: {
              create: [
                { title: "Instalar dependencias", priority: "Baja" }
              ]
            }
          }
        ]
      }
    }
  })

  // 3. PROYECTO 2: E-commerce App
  const project2 = await prisma.project.create({
    data: {
      name: "E-commerce App",
      description: "Tienda online con pasarela de pagos",
      columns: {
        create: [
          {
            title: "Backlog",
            order: 1,
            tasks: {
              create: [
                { title: "Integrar Stripe", priority: "Alta" },
                { title: "Carrito de compras", priority: "Media" },
                { title: "Filtros de búsqueda", priority: "Baja" }
              ]
            }
          },
          {
            title: "Diseño UI",
            order: 2,
            tasks: {
              create: [
                { title: "Mockups de productos", priority: "Media" }
              ]
            }
          }
        ]
      }
    }
  })

  console.log(`✅ Seed finalizado con éxito:`)
  console.log(`- Creado: ${project1.name}`)
  console.log(`- Creado: ${project2.name}`)
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })