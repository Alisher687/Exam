import TodoApp from "@/components/TodoApp";

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            ✓
          </span>
          <span>Дела</span>
        </a>
        <nav className="navigation" aria-label="Основная навигация">
          <a className="nav-link active" href="/">
            Главная
          </a>
          <a className="nav-link" href="/about">
            О нас
          </a>
        </nav>
      </header>

      <section className="hero">
        <p className="eyebrow">Меньше хаоса — больше сделанного</p>
        <h1>Ваши задачи, под контролем.</h1>
        <p className="hero-copy">
          Запишите главное и двигайтесь вперёд — по одному делу за раз.
        </p>
      </section>

      <TodoApp />

      <footer className="footer">
        Задачи хранятся только в этом браузере
      </footer>
    </main>
  );
}
