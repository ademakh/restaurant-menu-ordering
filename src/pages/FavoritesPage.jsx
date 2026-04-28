import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../store/favoritesSlice";

function FavoritesPage() {
  const dispatch = useDispatch();
  const currentUser = useSelector(state => state.auth.currentUser);
  const favoritesByUser = useSelector(state => state.favorites.byUser);
  const favorites = favoritesByUser[currentUser?.login] || [];

  return (
    <div className="page" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <h2>❤️ Избранное</h2>
      {favorites.length === 0 ? (
        <p style={{ color: "#666", textAlign: "center", padding: "40px" }}>Нет избранных ресторанов</p>
      ) : (
        <div style={{ display: "grid", gap: "16px" }}>
          {favorites.map(restaurant => (
            <div key={restaurant.id} style={{ display: "flex", gap: "16px", alignItems: "center", padding: "16px", border: "1px solid #eee", borderRadius: "12px", background: "#fff" }}>
              <img src={restaurant.image} alt={restaurant.name} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "10px" }} />
              <div style={{ flex: 1 }}>
                <Link to={`/restaurants/${restaurant.id}`} style={{ textDecoration: "none", color: "#333" }}>
                  <h3 style={{ margin: 0 }}>{restaurant.name}</h3>
                </Link>
                <div style={{ fontSize: "13px", color: "#888" }}>{restaurant.category} • ★ {restaurant.rating}</div>
              </div>
              <button
                onClick={() => dispatch(toggleFavorite({ restaurant, userLogin: currentUser.login }))}
                style={{ padding: "8px 16px", background: "#ff4757", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}
              >
                Удалить
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;