import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  const styles = {
    navbar: {
      background: "#ffffff",
      borderBottom: "1px solid #eaeaea",
      padding: "12px 0",
      marginBottom: "30px"
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px"
    },
    links: {
      display: "flex",
      gap: "8px",
      flexWrap: "wrap",
      justifyContent: "center"
    },
    btn: {
      padding: "8px 20px",
      color: "#555",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: "500",
      borderRadius: "30px",
      transition: "all 0.2s ease",
      background: "transparent"
    },
    btnActive: {
      background: "#1a1a1a",
      color: "white"
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.links}>
          <Link
            to="/"
            style={isActive("/") ? { ...styles.btn, ...styles.btnActive } : styles.btn}
          >
            Главная
          </Link>
          <Link
            to="/restaurants"
            style={isActive("/restaurants") ? { ...styles.btn, ...styles.btnActive } : styles.btn}
          >
            Рестораны
          </Link>
          <Link
            to="/favorites"
            style={isActive("/favorites") ? { ...styles.btn, ...styles.btnActive } : styles.btn}
          >
            Избранное
          </Link>
          <Link
            to="/cart"
            style={isActive("/cart") ? { ...styles.btn, ...styles.btnActive } : styles.btn}
          >
            Корзина
          </Link>
          <Link
            to="/orders"
            style={isActive("/orders") ? { ...styles.btn, ...styles.btnActive } : styles.btn}
          >
            Мои заказы
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;