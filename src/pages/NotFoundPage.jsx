import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)', color: 'var(--text)'
    }}>
      <div style={{ fontSize: '80px', marginBottom: '16px' }}>🍽️</div>
      <h1 style={{ fontSize: '72px', fontWeight: '900', margin: '0', color: 'var(--accent)' }}>404</h1>
      <h2 style={{ fontSize: '24px', margin: '12px 0 8px', color: 'var(--text)' }}>Страница не найдена</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '15px' }}>
        Похоже, это блюдо ещё не в меню
      </p>
      <Link to="/" style={{
        padding: '12px 28px', background: 'var(--accent)', color: 'white',
        borderRadius: '10px', textDecoration: 'none', fontWeight: '700', fontSize: '15px'
      }}>
        На главную
      </Link>
    </div>
  );
}

export default NotFoundPage;