import { Task } from "../lib/types";
import { TaskCard } from "./TaskCard";

export function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit
}: {
  tasks: Task[];
  onToggle: (task: Task) => void;
  onDelete: (task: Task) => void;
  onEdit: (task: Task) => void;
}) {
  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={() => onToggle(task)}
          onDelete={() => onDelete(task)}
          onEdit={() => onEdit(task)}
        />
      ))}
    </ul>
  );
}
