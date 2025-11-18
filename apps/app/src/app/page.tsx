'use client';

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchTasks, createTask, updateTask, deleteTask } from "../lib/api";
import { Task } from "../lib/types";
import { TaskList } from "../components/TaskList";
import { TaskForm } from "../components/TaskForm";

import { ModalEdit } from "../components/ModalEdit";
import { ConfirmDeleteModal } from "../components/ConfirmDeleteModal";
import { DropdownFilter } from "../components/DropdownFilter";
import { Input } from "@/components/ui/input";

export default function TasksPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'done' | 'notDone'>('all');
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<Task[]>({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  const createMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
  });

  const updateMutation = useMutation({
    mutationFn: (payload: { id: string; values: Partial<Task> }) => 
      updateTask(payload.id, payload.values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteTask(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
  });

  const tasks = Array.isArray(data) ? data : [];

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done' && !task.done) return false;
    if (filter === 'notDone' && task.done) return false;
    if (
      search &&
      !task.title.toLowerCase().includes(search.toLowerCase()) && 
      !(task.description || '').toLowerCase().includes(search.toLowerCase())
    ) return false;
    return true;
  });

  const filterOptions = [
    { value: "all", label: "Всі" },
    { value: "done", label: "Виконані" },
    { value: "notDone", label: "Невиконані" },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Task Manager</h1>

      {/* Пошук та фільтр */}
      <div className="mb-6 flex gap-4 items-center">
        <Input
          type="text"
          placeholder="Пошук задач..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1"
        />
        <DropdownFilter 
          value={filter} 
          onChange={(val) => setFilter(val as 'all' | 'done' | 'notDone')} 
          options={filterOptions} 
        />
      </div>

      {/* Список задач */}
      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onToggle={task => updateMutation.mutate({ id: task.id, values: { done: !task.done } })}
          onDelete={task => setTaskToDelete(task)}
          onEdit={task => setEditTask(task)}
        />
      )}

      {/* Форма додавання нової задачі */}
      <TaskForm onCreate={data => createMutation.mutate(data)} />

      {/* Модальне вікно редагування */}
      <ModalEdit
        task={editTask}
        onSave={values => {
          if (editTask) {
            updateMutation.mutate({ id: editTask.id, values });
            setEditTask(null);
          }
        }}
        onClose={() => setEditTask(null)}
      />

      {/* Модальне вікно підтвердження видалення */}
      <ConfirmDeleteModal
        open={!!taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={() => {
          if (taskToDelete) {
            deleteMutation.mutate(taskToDelete.id);
            setTaskToDelete(null);
          }
        }}
      />
    </div>
  );
}
