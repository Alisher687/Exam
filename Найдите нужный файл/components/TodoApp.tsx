"use client";

import { useEffect, useState } from "react";
import TaskForm from "@/components/TaskForm";
import TaskItem from "@/components/TaskItem";
import { loadTasks, saveTasks } from "@/lib/tasks";
import type { Task } from "@/lib/types";

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTasks(loadTasks());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveTasks(tasks);
    }
  }, [isLoaded, tasks]);

  function addTask(text: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      done: false,
    };
    setTasks((currentTasks) => [newTask, ...currentTasks]);
  }

  function toggleTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function deleteTask(id: string) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  const completedCount = tasks.filter((task) => task.done).length;

  return (
    <section className="todo-card" aria-labelledby="todo-title">
      <div className="todo-heading">
        <div>
          <h2 id="todo-title">Мой список</h2>
          <p>Ваш план на сегодня</p>
        </div>
        <span className="task-count">
          {completedCount} / {tasks.length} готово
        </span>
      </div>

      <TaskForm onAdd={addTask} />

      {tasks.length > 0 ? (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      ) : (
        <p className="empty-state">Пока задач нет. Добавьте первую выше.</p>
      )}
    </section>
  );
}
