import { createSlice } from '@reduxjs/toolkit';

const DEFAULT_USERS = [
  { login: 'admin', password: 'admin123', role: 'admin', name: 'Администратор' },
  { login: 'user1', password: '1234', role: 'user', name: 'Adema' },
];

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    currentUser: null,
    users: DEFAULT_USERS,
    error: null,
  },
  reducers: {
    login: (state, action) => {
      const { login, password } = action.payload;
      const user = state.users.find(u => u.login === login && u.password === password);
      if (user) {
        state.currentUser = { login: user.login, role: user.role, name: user.name };
        state.error = null;
      } else {
        state.error = 'Неверный логин или пароль';
      }
    },
    register: (state, action) => {
      const { login, password, name } = action.payload;
      const exists = state.users.find(u => u.login === login);
      if (exists) {
        state.error = 'Пользователь с таким логином уже существует';
        return;
      }
      const newUser = { login, password, role: 'user', name: name || login };
      state.users.push(newUser);
      state.currentUser = { login: newUser.login, role: newUser.role, name: newUser.name };
      state.error = null;
    },
    logout: (state) => {
      state.currentUser = null;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { login, logout, register, clearError } = authSlice.actions;
export default authSlice.reducer;