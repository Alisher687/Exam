export default function AboutPage() {
  return (
    <main className="page-shell about-shell">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            ✓
          </span>
          <span>Дела</span>
        </a>
        <nav className="navigation" aria-label="Основная навигация">
          <a className="nav-link" href="/">
            Главная
          </a>
          <a className="nav-link active" href="/about">
            О нас
          </a>
        </nav>
      </header>

      <section className="about-card">
        <p className="eyebrow">О проекте</p>
        <h1>Страница приложения</h1>
        <p>
          Это небольшой список задач на Next.js. Добавляйте дела, отмечайте
          выполненные и возвращайтесь к ним позже — список сохранится в вашем
          браузере.
        </p>
        <a className="button button-primary" href="/">
          Вернуться к задачам
        </a>
      </section>
    </main>
  );
}
