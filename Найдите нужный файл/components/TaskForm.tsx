"use client";

import { useState, type FormEvent } from "react";

type TaskFormProps = {
  onAdd: (text: string) => void;
};

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [text, setText] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) {
      return;
    }
    onAdd(trimmedText);
    setText("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Например, закончить проект"
        aria-label="Текст новой задачи"
      />
      <button className="button button-primary" type="submit" disabled={!text.trim()}>
        Добавить задачу
      </button>
    </form>
  );
}
