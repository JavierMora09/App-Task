// src/features/board/Column.tsx
import { useState } from 'react';
import type { Column as ColumnType } from '../../types';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';
import { CreateTaskModal } from './CreateTaskModal';

interface Props {
  column: ColumnType;
  onRefresh: () => void; // <-- Ahora la columna ya sabe recibir esto
}

export const Column = ({ column, onRefresh }: Props) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex-1 min-w-[300px] bg-slate-50/50 rounded-2xl p-4 flex flex-col h-full border border-slate-100">
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-sm text-slate-700 uppercase tracking-tight">{column.title}</h3>
          <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-bold">
            {column.tasks.length}
          </span>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="p-1 hover:bg-indigo-100 text-slate-400 hover:text-indigo-600 rounded-lg transition-colors"
        >
          <Plus size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar">
        {column.tasks.map(task => (
          // Pasamos onRefresh también a la tarjeta para que pueda borrarse
          <TaskCard key={task.id} task={task} onRefresh={onRefresh} />
        ))}
      </div>

      {showModal && (
        <CreateTaskModal 
          columnId={column.id} 
          onClose={() => setShowModal(false)} 
          onTaskCreated={onRefresh} 
        />
      )}
    </div>
  );
};