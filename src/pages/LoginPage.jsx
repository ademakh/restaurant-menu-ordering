import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, register, clearError } from '../store/authSlice';

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser, error } = useSelector(state => state.auth);

  const [tab, setTab] = useState('login'); 
  const [loginVal, setLoginVal] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (currentUser) navigate('/');
  }, [currentUser, navigate]);

  const switchTab = (t) => {
    setTab(t);
    setLoginVal(''); setPassword(''); setName(''); setConfirmPassword('');
    setLocalError('');
    dispatch(clearError());
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLocalError('');
    dispatch(login({ login: loginVal, password }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setLocalError('');
    if (!loginVal.trim() || !password.trim() || !name.trim()) {
      setLocalError('Заполните все поля'); return;
    }
    if (password !== confirmPassword) {
      setLocalError('Пароли не совпадают'); return;
    }
    if (password.length < 4) {
      setLocalError('Пароль минимум 4 символа'); return;
    }
    dispatch(register({ login: loginVal.trim(), password, name: name.trim() }));
  };

  const displayError = localError || error;

  const inputStyle = (hasError) => ({
    width: '100%', padding: '12px 14px', borderRadius: '10px',
    border: `1px solid ${hasError ? '#ff4757' : '#e0e0e0'}`,
    fontSize: '14px', boxSizing: 'border-box', outline: 'none',
    transition: 'border-color 0.2s'
  });

  const labelStyle = {
    display: 'block', marginBottom: '6px',
    fontSize: '12px', fontWeight: '600',
    color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px'
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: 'linear-gradient(135deg, #f5f5f5 0%, #e8f5ee 100%)'
    }}>
      <div style={{
        background: '#fff', borderRadius: '24px', padding: '40px',
        width: '400px', boxShadow: '0 20px 60px rgba(0,0,0,0.1)'
      }}>
        {/* Логотип */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>🍽️</div>
          <h1 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: '800' }}>Restaurant Menu</h1>
          <p style={{ margin: 0, color: '#aaa', fontSize: '13px' }}>Вкусно и удобно</p>
        </div>

        {/* Вкладки */}
        <div style={{
          display: 'flex', background: '#f5f5f5', borderRadius: '12px',
          padding: '4px', marginBottom: '24px'
        }}>
          {['login', 'register'].map(t => (
            <button key={t} onClick={() => switchTab(t)} style={{
              flex: 1, padding: '10px', border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontSize: '14px', fontWeight: '600',
              background: tab === t ? '#fff' : 'transparent',
              color: tab === t ? '#2c7a4d' : '#888',
              boxShadow: tab === t ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
              transition: 'all 0.2s'
            }}>
              {t === 'login' ? '🔑 Войти' : '✨ Регистрация'}
            </button>
          ))}
        </div>

        {/* Форма входа */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Логин</label>
              <input
                type="text" value={loginVal} placeholder="Введите логин"
                onChange={e => { setLoginVal(e.target.value); dispatch(clearError()); }}
                style={inputStyle(!!displayError)}
              />
            </div>
            <div>
              <label style={labelStyle}>Пароль</label>
              <input
                type="password" value={password} placeholder="••••••••"
                onChange={e => { setPassword(e.target.value); dispatch(clearError()); }}
                style={inputStyle(!!displayError)}
              />
            </div>
            {displayError && (
              <p style={{ margin: 0, color: '#ff4757', fontSize: '13px', textAlign: 'center' }}>❌ {displayError}</p>
            )}
            <button type="submit" style={{
              padding: '14px', background: '#2c7a4d', color: 'white',
              border: 'none', borderRadius: '10px', cursor: 'pointer',
              fontSize: '15px', fontWeight: '700', marginTop: '4px'
            }}>
              Войти
            </button>

            {/* Подсказка */}
            <div style={{ padding: '14px', background: '#f8f8f8', borderRadius: '10px' }}>
              <p style={{ margin: '0 0 8px', fontSize: '11px', fontWeight: '700', color: '#aaa', textTransform: 'uppercase' }}>
                Тестовые аккаунты
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span> <b>admin</b> / admin123</span>
                  <span style={{ color: '#2c7a4d', fontWeight: '600' }}>Администратор</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>👤 <b>user1</b> / 1234</span>
                  <span style={{ color: '#888' }}>Пользователь</span>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Форма регистрации */}
        {tab === 'register' && (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={labelStyle}>Имя</label>
              <input
                type="text" value={name} placeholder="Как вас зовут?"
                onChange={e => { setName(e.target.value); setLocalError(''); dispatch(clearError()); }}
                style={inputStyle(!!displayError)}
              />
            </div>
            <div>
              <label style={labelStyle}>Логин</label>
              <input
                type="text" value={loginVal} placeholder="Придумайте логин"
                onChange={e => { setLoginVal(e.target.value); setLocalError(''); dispatch(clearError()); }}
                style={inputStyle(!!displayError)}
              />
            </div>
            <div>
              <label style={labelStyle}>Пароль</label>
              <input
                type="password" value={password} placeholder="Минимум 4 символа"
                onChange={e => { setPassword(e.target.value); setLocalError(''); dispatch(clearError()); }}
                style={inputStyle(!!displayError)}
              />
            </div>
            <div>
              <label style={labelStyle}>Подтвердите пароль</label>
              <input
                type="password" value={confirmPassword} placeholder="Повторите пароль"
                onChange={e => { setConfirmPassword(e.target.value); setLocalError(''); dispatch(clearError()); }}
                style={inputStyle(!!displayError)}
              />
            </div>
            {displayError && (
              <p style={{ margin: 0, color: '#ff4757', fontSize: '13px', textAlign: 'center' }}>❌ {displayError}</p>
            )}
            <button type="submit" style={{
              padding: '14px', background: '#2c7a4d', color: 'white',
              border: 'none', borderRadius: '10px', cursor: 'pointer',
              fontSize: '15px', fontWeight: '700'
            }}>
              Зарегистрироваться
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default LoginPage;