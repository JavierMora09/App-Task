// src/features/board/CreateTaskModal.tsx
import { useState } from 'react';
import { X } from 'lucide-react';

interface Props {
  columnId: string;
  onClose: () => void;
  onTaskCreated: () => void;
}

export const CreateTaskModal = ({ columnId, onClose, onTaskCreated }: Props) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Media');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    await fetch('http://localhost:3000/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, priority, columnId }),
    });

    onTaskCreated(); // Avisa al padre que recargue los datos
    onClose();      // Cierra el modal
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border border-slate-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">Nueva Tarea</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Título de la tarea</label>
            <input 
              autoFocus
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none"
              placeholder="Ej: Diseñar el login..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Prioridad</label>
            <select 
              className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Baja">Baja 🟢</option>
              <option value="Media">Media 🟡</option>
              <option value="Alta">Alta 🔴</option>
            </select>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all mt-4"
          >
            Crear Tarea
          </button>
        </form>
      </div>
    </div>
  );
};