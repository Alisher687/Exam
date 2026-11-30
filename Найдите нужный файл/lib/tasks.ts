import type { Task } from "@/lib/types";

const STORAGE_KEY = "find-needed-file:tasks";

const exampleTask: Task = {
  id: "1",
  text: "Изучить React",
  done: false,
};

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const task = value as Record<string, unknown>;
  return (
    typeof task.id === "string" &&
    typeof task.text === "string" &&
    typeof task.done === "boolean"
  );
}

export function loadTasks(): Task[] {
  const savedTasks = window.localStorage.getItem(STORAGE_KEY);
  if (savedTasks === null) {
    return [exampleTask];
  }

  const parsedTasks: unknown = JSON.parse(savedTasks);
  if (!Array.isArray(parsedTasks) || !parsedTasks.every(isTask)) {
    throw new Error("Сохранённый список задач имеет неверный формат.");
  }
  return parsedTasks;
}

export function saveTasks(tasks: Task[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
