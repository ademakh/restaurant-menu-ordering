import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/authSlice";
import ThemeToggleRedux from "./ThemeToggleRedux";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector(state => state.auth.currentUser);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header>
      <h1>Restaurant Menu</h1>
      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <ThemeToggleRedux />
        {currentUser && (
          <>
            <span style={{ fontSize: "14px", color: "#555" }}>
              {currentUser.role === 'admin' ? '' : '👤'} {currentUser.name}
            </span>
            <button onClick={handleLogout} style={{
              padding: "8px 16px", background: "#ff4757", color: "white",
              border: "none", borderRadius: "20px", cursor: "pointer",
              fontSize: "13px", fontWeight: "500"
            }}>
              Выйти
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;