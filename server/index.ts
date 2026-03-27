// server/index.ts
import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// 1. URL de tu base de datos (asegúrate de que coincida con la de tu .env)
const connectionString = "postgresql://postgres:1234@localhost:5432/Apptask?schema=public";

// 2. Crear el Pool de conexiones nativo de Postgres
const pool = new Pool({ connectionString });

// 3. Crear el adaptador de Prisma
const adapter = new PrismaPg(pool);

// 4. Inicializar Prisma pasando el adaptador (¡Adiós error!)
const prisma = new PrismaClient({ adapter });

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// --- RUTAS (Endpoints) ---
// 1. RUTA PARA EL TABLERO (Trae todo: columnas y tareas)
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      include: {
        columns: {
          orderBy: { order: 'asc' },
          include: { tasks: { orderBy: { createdAt: 'desc' } } }
        }
      }
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener proyectos" });
  }
});

// 2. NUEVA RUTA PARA LA SIDEBAR (Trae solo nombres e IDs)
// Asegúrate de que esta ruta esté AQUÍ escrita exactamente así
app.get('/api/projects/list', async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      select: {
        id: true,
        name: true,
      },
    });
    res.json(projects);
  } catch (error) {
    console.error("Error en /api/projects/list:", error);
    res.status(500).json({ error: "Error al listar proyectos" });
  }
});

  app.post('/api/tasks', async (req, res) => {
    const { title, priority, columnId } = req.body;
    try {
      const newTask = await prisma.task.create({
        data: {
          title,
          priority,
          columnId,
        },
      });
      res.json(newTask);
    } catch (error) {
      res.status(500).json({ error: "No se pudo crear la tarea" });
    }


    app.delete('/api/tasks/:id', async (req, res) => {
      const { id } = req.params;
      try {
        await prisma.task.delete({
          where: { id: id },
        });
        res.json({ message: "Tarea borrada con éxito" });
      } catch (error) {
        res.status(500).json({ error: "No se pudo borrar la tarea" });
      }
    });


  });

// Arrancar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor API corriendo en http://localhost:${PORT}`);
});