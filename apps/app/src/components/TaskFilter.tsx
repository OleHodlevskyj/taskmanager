export function TaskFilter({
  search, setSearch, filter, setFilter
}: {
  search: string;
  setSearch: (val: string) => void;
  filter: "all" | "done" | "notDone";
  setFilter: (val: "all" | "done" | "notDone") => void;
}) {
  return (
    <div className="mb-4 flex gap-2">
      <input
        type="text"
        placeholder="Пошук задач..."
        className="border px-2 py-1 rounded bg-white dark:bg-neutral"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <select
        className="border px-2 py-1 rounded bg-white dark:bg-neutral"
        value={filter}
        onChange={e => setFilter(e.target.value as "all" | "done" | "notDone")}
      >
        <option value="all">Всі</option>
        <option value="done">Виконані</option>
        <option value="notDone">Невиконані</option>
      </select>
    </div>
  );
}
