import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/themeSlice';

const ThemeToggleRedux = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.theme);
  const isDarkMode = theme === 'dark';

  return (
    <button 
      onClick={() => dispatch(toggleTheme())}
      className="theme-toggle"
      style={{
        background: isDarkMode ? '#374151' : '#f3f4f6',
        color: isDarkMode ? '#f3f4f6' : '#374151',
        border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
        borderRadius: '24px',
        padding: '8px 16px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '14px',
        fontWeight: '500',
        transition: 'all 0.3s ease'
      }}
    >
      {isDarkMode ? (
        <>
          <span>🌙</span> Dark
        </>
      ) : (
        <>
          <span>☀️</span> Light
        </>
      )}
    </button>
  );
};

export default ThemeToggleRedux;