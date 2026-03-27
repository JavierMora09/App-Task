// src/features/board/Board.tsx
import type { Project } from '../../types';
import { Column } from './Column'; // Asegúrate de tener este import
import { Plus, Filter, Share2, ChevronRight, MoreHorizontal } from 'lucide-react';

interface Props {
  project: Project;
  onRefresh: () => void; // <-- Añade esto a la interfaz
}

export const Board = ({ project, onRefresh }: Props) => {
  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      
      {/* Cabecera del Proyecto (Header de la Vista) */}
      <div className="px-8 py-7 border-b border-slate-100 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            {/* Breadcrumb simple */}
            <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1.5">
              <span>Proyectos</span>
              <ChevronRight size={12} className="text-slate-300" />
              <span className="text-indigo-600 font-medium">{project.name}</span>
            </div>
            
            {/* Título y Descripción */}
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-slate-950 tracking-tighter">Tablero Kanban</h1>
              <button className="p-1.5 mt-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <MoreHorizontal size={18} />
              </button>
            </div>
            {project.description && (
              <p className="text-sm text-slate-500 mt-1 max-w-2xl">{project.description}</p>
            )}
          </div>

          {/* Botones de Acción */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all">
              <Filter size={16} className="text-slate-400" />
              Filtros
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all">
              <Share2 size={16} className="text-slate-400" />
              Compartir
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-[0.98]">
              <Plus size={19} strokeWidth={2.5} />
              Nueva Tarea
            </button>
          </div>
        </div>
      </div>

      {/* Área del Tablero (Contenedor de Columnas con scroll horizontal) */}
      <div className="flex-1 px-8 py-8 flex gap-6 overflow-x-auto bg-slate-50/30 custom-scrollbar-h">
        {project.columns.map(column => (
          <Column key={column.id} column={column} onRefresh={onRefresh} />
        ))}
        
        {/* Botón para añadir nueva columna */}
        <div className="w-[300px] shrink-0">
          <button className="w-full h-[54px] border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-slate-500 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all group">
            <Plus size={18} className="text-slate-400 group-hover:text-indigo-500" />
            <span className="text-sm font-medium">Añadir Columna</span>
          </button>
        </div>
      </div>
    </div>
  );
};