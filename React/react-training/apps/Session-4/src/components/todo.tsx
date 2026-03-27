import { useCallback, useMemo, useState } from "react";
interface TaskType {
  id: number;
  data: string;
  completed: boolean;
}

type FilterType = "All" | "Completed" | "Pending";
export default function Todo() {
  const [value, setValue] = useState<string>("");
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [filterMode, setFilterMode] = useState<FilterType>("All");

  function appendTask() {
    if (!value.trim()) return;
    const newTask: TaskType = {
      id: Date.now(),
      data: value,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
    setValue("");
  }

  function handleCheckBox(id: number) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  const filteredTasks = useMemo(() => {
    switch (filterMode) {
      case "Completed":
        return tasks.filter((t) => t.completed);
      case "Pending":
        return tasks.filter((t) => !t.completed);
      default:
        return tasks;
    }
  }, [tasks, filterMode]);
  const clearAllTasks = useCallback(() => {
    setTasks([]);
  }, [setTasks]);

  return (
    <>
      <h1>Todo List</h1>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={appendTask}>Add</button>
      <button onClick={() => setFilterMode("All")}>Show All</button>
      <button onClick={() => setFilterMode("Completed")}>
        Show Only Completed
      </button>
      <button onClick={() => setFilterMode("Pending")}>
        Show Only Pending
      </button>
      <button onClick={clearAllTasks}>clear task</button>

      <ul>
        {filteredTasks.map((t) => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => handleCheckBox(t.id)}
            />
            <span
              style={{
                textDecoration: t.completed ? "line-through" : "none",
              }}
            >
              {t.data}
            </span>
          </li>
        ))}
      </ul>

      <pre>{JSON.stringify(tasks, null, 2)}</pre>
    </>
  );
}
