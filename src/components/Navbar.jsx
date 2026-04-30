import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      backgroundColor: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      padding: '12px 0',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { to: '/', label: 'Главная' },
            { to: '/restaurants', label: 'Рестораны' },
            { to: '/favorites', label: 'Избранное' },
            { to: '/cart', label: 'Корзина' },
            { to: '/orders', label: 'Мои заказы' },
          ].map(({ to, label }) => (
            <Link key={to} to={to} style={{
              padding: '8px 20px',
              color: isActive(to) ? 'var(--navbar-active-text)' : 'var(--text-secondary)',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              borderRadius: '30px',
              background: isActive(to) ? 'var(--navbar-active-bg)' : 'transparent',
              transition: 'all 0.2s',
            }}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;