import React from "react";
import { Link } from "react-router-dom";
import PopularDishes from "../components/PopularDishes";

function HomePage() {
  <h2>Мы делаем процесс заказа еды простым и приятным</h2>
  const popularData = [
  {
    id: 1,
    restaurantName: "HAYAT",
    dishes: [
      {
        id: 1,
        name: "Pasta carbonara",
        price: "4500 ₸",
        image: "https://images.mid-day.com/images/images/2023/sep/International-Bacon-Day-2023-easy-recipes.jpg"
      },
      {
        id: 2,
        name: "Pizza Margherita",
        price: "3000 ₸",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Pizza_Margherita_stu_spivack.jpg/1280px-Pizza_Margherita_stu_spivack.jpg"
      }
    ]
  },
  {
    id: 2,
    restaurantName: "ZIRA",
    dishes: [
      {
        id: 3,
        name: "Sushi Roll",
        price: "6000 ₸",
        image: "https://i.pinimg.com/originals/5a/cd/dc/5acddc86f4c6faa8005675d6db35d81c.jpg"
      }
    ]
  }
];
  return (
    <div className="page">
      <h2>Добро пожаловать в MyRestaurant 🍽️</h2>
      <PopularDishes dishes={popularData} />
      <p>Выберите ресторан и закажите любимые блюда</p>

      <Link to="/restaurants" className="btn">
        Перейти к ресторанам
      </Link>
    </div>
  );
}

export default HomePage;