
import { Task } from "../lib/types";
import { Button } from "@/components/ui/button";

export function TaskCard({
  task,
  onToggle,
  onDelete,
  onEdit
}: {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
}) {
  return (
    <li className="card border rounded p-3 flex items-center justify-between bg-white dark:bg-neutral transition-colors">
      <div>
        <div className="font-medium">{task.title}</div>
        {task.description && <div className="text-gray-600">{task.description}</div>}
        <div className="text-xs text-gray-400">{task.done ? "Виконана" : "Не виконана"}</div>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onToggle} className="transition-colors">
          {task.done ? "Зробити невиконаною" : "Позначити виконаною"}
        </Button>
        <Button variant="secondary" onClick={onEdit}>
          Редагувати
        </Button>
        <Button variant="destructive" onClick={onDelete}>
          Видалити
        </Button>
      </div>
    </li>
  );
}
