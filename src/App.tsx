// src/App.tsx
import { useEffect, useState, useCallback } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { TopNav } from './components/layout/TopNav'
import { Board } from './features/board/Board'
import type { Project } from './types'

function App() {
  // Estados para la lista de la Sidebar y el proyecto activo
  const [allProjects, setAllProjects] = useState<{id: string, name: string}[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [projectData, setProjectData] = useState<Project | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 1. Cargar la lista inicial de nombres de proyectos
  useEffect(() => {
    fetch('http://localhost:3000/api/projects/list')
      .then(res => res.json())
      .then(data => {
        setAllProjects(data);
        if (data.length > 0) setActiveProjectId(data[0].id); // Selecciona el primero por defecto
      })
      .catch(err => setError("No se pudo cargar la lista de proyectos."));
  }, []);

  // 2. Función para cargar el detalle (columnas/tareas) del proyecto seleccionado
  const loadProjectDetail = useCallback(async () => {
    if (!activeProjectId) return;
    
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3000/api/projects`);
      const data: Project[] = await res.json();
      
      // Buscamos el proyecto que coincida con el ID activo
      const selected = data.find(p => p.id === activeProjectId);
      if (selected) {
        setProjectData(selected);
      }
      setError(null);
    } catch (err) {
      setError("Error al conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  }, [activeProjectId]);

  // Ejecutar carga de detalle cuando cambie el ID seleccionado
  useEffect(() => {
    loadProjectDetail();
  }, [loadProjectDetail]);

  if (error) return (
    <div className="h-screen w-full flex items-center justify-center bg-red-50 p-8">
      <div className="bg-white p-6 rounded-2xl border border-red-200 shadow-xl text-center">
        <p className="text-sm text-red-600 font-bold">{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 text-xs underline">Reintentar</button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden text-slate-900">
      {/* Pasamos la lista y la función de selección a la Sidebar */}
      <Sidebar 
        projects={allProjects} 
        activeProjectId={activeProjectId} 
        onSelectProject={setActiveProjectId} 
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        <TopNav />
        
        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center bg-slate-50/50">
            <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-400 font-medium animate-pulse">Sincronizando tablero...</p>
          </div>
        ) : (
          projectData && <Board project={projectData} onRefresh={loadProjectDetail} />
        )}
      </main>
    </div>
  );
}

export default App;