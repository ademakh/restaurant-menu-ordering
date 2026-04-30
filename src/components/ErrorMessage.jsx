import React from "react";

function ErrorMessage({ message = "Что-то пошло не так", onRetry }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '60px 20px', gap: '16px'
    }}>
      <div style={{ fontSize: '48px' }}>⚠️</div>
      <h3 style={{ color: 'var(--text)', margin: 0, fontSize: '18px' }}>Ошибка</h3>
      <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '14px', textAlign: 'center' }}>
        {message}
      </p>
      {onRetry && (
        <button onClick={onRetry} style={{
          padding: '10px 24px', background: 'var(--accent)', color: 'white',
          border: 'none', borderRadius: '8px', cursor: 'pointer',
          fontSize: '14px', fontWeight: '600'
        }}>
          Попробовать снова
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;