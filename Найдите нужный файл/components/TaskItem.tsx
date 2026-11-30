"use client";

import type { Task } from "@/lib/types";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps) {
  return (
    <li className="task-row">
      <label className="task-label">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span className={`task-text${task.done ? " completed" : ""}`}>
          {task.text}
        </span>
      </label>
      <button
        className="icon-button"
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Удалить задачу: ${task.text}`}
        title="Удалить задачу"
      >
        ×
      </button>
    </li>
  );
}
