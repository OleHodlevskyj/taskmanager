import { Button } from "@/components/ui/button";

export function TaskForm({ onCreate }: { onCreate: (data: { title: string; description?: string }) => void }) {
  return (
    <form
      className="mt-8 flex gap-2"
      onSubmit={e => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        onCreate({
          title: String(formData.get("title")),
          description: String(formData.get("description")),
        });
        (e.target as HTMLFormElement).reset();
      }}
    >
      <input name="title" required placeholder="Заголовок" className="border px-2 py-1 rounded bg-white dark:bg-neutral" />
      <input name="description" placeholder="Опис" className="border px-2 py-1 rounded bg-white dark:bg-neutral" />
      <Button type="submit" variant="ghost">
        Додати
      </Button>
    </form>
  );
}
