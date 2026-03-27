// src/features/board/TaskCard.tsx
import type { Task } from '../../types';
import { Calendar, Trash2 } from 'lucide-react';

interface Props {
  task: Task;
  onRefresh: () => void;
}

export const TaskCard = ({ task, onRefresh }: Props) => {
  
  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Evita que se disparen otros clicks
    if (!confirm('¿Seguro que quieres borrar esta tarea?')) return;

    try {
      await fetch(`http://localhost:3000/api/tasks/${task.id}`, {
        method: 'DELETE',
      });
      onRefresh(); // <-- ¡Aquí ocurre la magia! La lista se actualiza sola
    } catch (error) {
      console.error("Error al borrar:", error);
    }
  };

  const priorityColor = {
    Alta: 'bg-red-500',
    Media: 'bg-yellow-500',
    Baja: 'bg-green-500'
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${priorityColor[task.priority] || 'bg-slate-400'}`}></div>
          <span className="text-[10px] font-semibold uppercase text-slate-500">{task.priority}</span>
        </div>
        
        {/* Botón de borrar que solo aparece al pasar el mouse (hover) */}
        <button 
          onClick={handleDelete}
          className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <h4 className="text-sm font-semibold text-slate-800 mb-3">{task.title}</h4>
      
      <div className="flex items-center text-slate-400">
        <Calendar size={12} className="mr-1" />
        <span className="text-[11px]">{new Date(task.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};