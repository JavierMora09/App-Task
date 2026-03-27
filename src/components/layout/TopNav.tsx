// src/components/layout/TopNav.tsx
import { Search, Bell, ChevronDown } from 'lucide-react';

export const TopNav = () => {
  return (
    <header className="h-16 border-b border-slate-200 flex items-center justify-between px-8 bg-white shrink-0 z-10">
      {/* Buscador Global */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar tareas, proyectos o etiquetas..."
            className="w-full pl-10 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 outline-none transition-all"
          />
        </div>
      </div>

      {/* Acciones Derecha (Notificaciones y Perfil) */}
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full relative transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
        
        <div className="flex items-center gap-3 cursor-pointer p-1.5 hover:bg-slate-50 rounded-lg transition-colors group">
          <img 
            src="https://api.dicebear.com/8.x/notionists/svg?seed=Felix" 
            alt="Profile" 
            className="w-9 h-9 rounded-full bg-indigo-100 border border-slate-200"
          />
          <div className="text-left hidden sm:block">
            <p className="text-xs font-bold text-slate-900 leading-none">Juan Doe</p>
            <p className="text-[10px] text-slate-500">Fullstack Dev</p>
          </div>
          <ChevronDown size={16} className="text-slate-400 group-hover:text-slate-600" />
        </div>
      </div>
    </header>
  );
};