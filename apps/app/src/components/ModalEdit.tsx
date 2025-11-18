import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Task } from "../lib/types";
import { useState, useEffect } from "react";

export function ModalEdit({
  task,
  onSave,
  onClose,
}: {
  task: Task | null;
  onSave: (values: { title?: string; description?: string; done?: boolean }) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    setTitle(task?.title ?? "");
    setDescription(task?.description ?? "");
  }, [task]);

  if (!task) return null;

  return (
    <Dialog open={!!task} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Редагувати задачу</DialogTitle>
          <DialogDescription>
            Внесіть зміни до задачі та натисніть "Зберегти".
          </DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-2 mt-4"
          onSubmit={(e) => {
            e.preventDefault();
            onSave({ title, description });
            onClose();
          }}
        >
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Заголовок"
          />
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Опис"
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary" onClick={onClose}>
                Скасувати
              </Button>
            </DialogClose>
            <Button type="submit" variant="ghost">
              Зберегти
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
