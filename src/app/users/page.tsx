// src/app/users/page.tsx
//
// ─────────────────────────────────────────────────────────────────────────────
// ПОЧЕМУ ЗДЕСЬ НЕ НУЖЕН 'use client'?
//
// В Next.js App Router все компоненты по умолчанию являются
// React Server Components (RSC). Директива 'use client' нужна только когда:
//   • используются хуки (useState, useEffect, useContext…)
//   • нужны браузерные API (window, document, localStorage…)
//   • навешиваются обработчики событий (onClick, onChange…)
//
// Этот компонент ничего из этого не делает — он только:
//   1. Асинхронно получает данные прямо в теле компонента (SSR)
//   2. Возвращает статичную разметку
//
// Результат: готовый HTML отправляется клиенту, JS-бандл не нужен.
// cache: 'no-store' = данные не кэшируются, список свежий при каждом запросе.
// ─────────────────────────────────────────────────────────────────────────────

import styles from "./page.module.css";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  company: { name: string };
  address: { city: string };
}

export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store", // SSR: всегда свежие данные, без кэша
  });

  if (!res.ok) {
    throw new Error(`Не удалось загрузить пользователей: ${res.status}`);
  }

  const users: User[] = await res.json();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Users</h1>
        <p className={styles.subtitle}>{users.length} members registered</p>
      </header>

      <ul className={styles.list} role="list">
        {users.map((user) => (
          <li key={user.id} className={styles.card}>
            <div className={styles.avatar} aria-hidden="true">
              {user.name.charAt(0)}
            </div>

            <div className={styles.info}>
              <span className={styles.name}>{user.name}</span>
              <span className={styles.meta}>@{user.username}</span>
              <span className={styles.meta}>{user.email}</span>
            </div>

            <div className={styles.tags}>
              <span className={styles.tag}>{user.company.name}</span>
              <span className={styles.tag}>{user.address.city}</span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
