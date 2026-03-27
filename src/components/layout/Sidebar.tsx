// src/components/layout/Sidebar.tsx
import { LayoutDashboard, CheckSquare, Folder, Settings, Plus, BarChart3 } from 'lucide-react';

// Definimos qué necesita la Sidebar para funcionar
interface SidebarProps {
  projects: { id: string; name: string }[]; // Lista de proyectos de la DB
  activeProjectId: string | null;           // Cuál está seleccionado
  onSelectProject: (id: string) => void;    // Función para cambiar de proyecto
}

export const Sidebar = ({ projects, activeProjectId, onSelectProject }: SidebarProps) => {
  return (
    <aside className="w-64 border-r border-slate-200 flex flex-col p-4 shrink-0 bg-white z-20">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-2 mb-9 mt-1">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-indigo-100">
          <CheckSquare size={20} strokeWidth={3} />
        </div>
        <span className="font-extrabold text-xl tracking-tighter text-slate-950">Taskify<span className='text-indigo-600'>.</span></span>
      </div>

      {/* Menú Principal (Estático por ahora) */}
      <nav className="space-y-1.5 mb-9">
        <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Menú</p>
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors group">
          <LayoutDashboard size={19} className="text-slate-400 group-hover:text-slate-600" />
          <span className="text-sm">Dashboard</span>
        </div>
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-indigo-50 text-indigo-700 font-medium cursor-pointer">
          <CheckSquare size={19} className="text-indigo-600" />
          <span className="text-sm">Mis Tareas</span>
        </div>
      </nav>

      {/* Lista de Proyectos Dinámica */}
      <nav className="space-y-1.5 grow overflow-y-auto pr-1 -mr-1 custom-scrollbar">
        <div className="flex items-center justify-between px-3 mb-3">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Proyectos</p>
          <button className="text-slate-400 hover:text-indigo-600 transition-colors p-0.5 rounded">
            <Plus size={16} />
          </button>
        </div>
        
        {projects.map(proj => (
          <button 
            key={proj.id} 
            onClick={() => onSelectProject(proj.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
              activeProjectId === proj.id 
                ? 'bg-slate-100 text-slate-950 font-semibold shadow-sm border border-slate-200' 
                : 'text-slate-500 hover:bg-slate-50 border border-transparent'
            }`}
          >
            <Folder size={18} className={activeProjectId === proj.id ? 'text-indigo-600' : 'text-slate-400'} />
            <span className="text-sm truncate">{proj.name}</span>
          </button>
        ))}
      </nav>

      <div className="pt-4 border-t border-slate-100 mt-auto">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors">
          <Settings size={19} className="text-slate-400" />
          <span className="text-sm">Configuración</span>
        </div>
      </div>
    </aside>
  );
};