import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="page">
      <h2>Добро пожаловать в MyRestaurant 🍽️</h2>
      <p>Выберите ресторан и закажите любимые блюда</p>

      <Link to="/restaurants" className="btn">
        Перейти к ресторанам
      </Link>
    </div>
  );
}

export default HomePage;