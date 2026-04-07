import React from "react";
import { useParams, Link } from "react-router-dom";

function RestaurantDetails({ restaurants, addToCart }) {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === parseInt(id));

  if (!restaurant) return <p>Ресторан не найден</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px" }}>
      <Link to="/restaurants" style={{ display: "inline-block", marginBottom: "20px", color: "#666", textDecoration: "none" }}>
        ← Назад
      </Link>
      <div style={{ 
        display: "flex", 
        gap: "20px", 
        alignItems: "center", 
        background: "#fafafa", 
        padding: "20px", 
        borderRadius: "16px", 
        marginBottom: "30px" 
      }}>
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "12px" }}
        />
        <div>
          <h2 style={{ margin: "0 0 8px 0", fontSize: "24px" }}>{restaurant.name}</h2>
          <div style={{ display: "flex", gap: "10px" }}>
            <span style={{ fontSize: "13px", background: "#e8e8e8", padding: "4px 12px", borderRadius: "20px" }}>{restaurant.category}</span>
            <span style={{ fontSize: "13px", background: "#fff0db", padding: "4px 12px", borderRadius: "20px" }}>★ {restaurant.rating}</span>
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: "20px", fontSize: "20px", fontWeight: "600" }}>🍽️ Меню</h3>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {restaurant.dishes?.map(dish => (
          <div key={dish.id} style={{ 
            display: "flex", 
            gap: "16px", 
            alignItems: "center", 
            padding: "12px", 
            border: "1px solid #eee", 
            borderRadius: "12px",
            transition: "all 0.2s"
          }}>
            <img 
              src={dish.image} 
              alt={dish.name} 
              style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "10px" }}
            />
            <div style={{ flex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "16px", fontWeight: "500", color: "#333" }}>{dish.name}</span>
              <span style={{ fontSize: "15px", fontWeight: "600", color: "#2c7a4d" }}>{dish.price} tg</span>
            </div>
            <button
              onClick={() => addToCart(dish, restaurant.name)}
              style={{
                padding: "8px 20px",
                background: "#2c7a4d",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "500",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => e.target.style.background = "#1e5a38"}
              onMouseLeave={(e) => e.target.style.background = "#2c7a4d"}
            >
              Выбрать
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantDetails;