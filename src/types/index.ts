// src/types/index.ts

export type Priority = 'Alta' | 'Media' | 'Baja';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  columnId: string;
  createdAt: string;
}

export interface Column {
  id: string;
  title: string;
  order: number;
  tasks: Task[];
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  columns: Column[];
}