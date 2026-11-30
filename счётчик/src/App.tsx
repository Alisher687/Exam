import { useState } from "react";

type CounterProps = {
  title: string;
};

function Counter({ title }: CounterProps) {
  const [count, setCount] = useState(0);

  return (
    <section className="counter" aria-label={title}>
      <p className="eyebrow">Простой инструмент</p>
      <h1>{title}</h1>
      <p className="description">Нажимайте кнопки, чтобы изменить значение</p>

      <output className="count" aria-live="polite" aria-label="Текущее значение">
        {count}
      </output>

      <div className="actions">
        <button
          className="button button-secondary"
          type="button"
          onClick={() => setCount((current) => Math.max(0, current - 1))}
          disabled={count === 0}
        >
          Уменьшить
        </button>
        <button
          className="button button-primary"
          type="button"
          onClick={() => setCount((current) => current + 1)}
        >
          Увеличить
        </button>
        <button
          className="button button-secondary"
          type="button"
          onClick={() => setCount(0)}
          disabled={count === 0}
        >
          Сбросить
        </button>
      </div>
      <p className="hint">Минимальное значение — 0</p>
    </section>
  );
}

export default function App() {
  return (
    <main className="page">
      <Counter title="Мой счётчик" />
    </main>
  );
}
