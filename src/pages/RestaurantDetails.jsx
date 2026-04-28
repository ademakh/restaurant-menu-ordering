import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { addDish, deleteDish, updateDish } from "../store/restaurantsSlice";

function RestaurantDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const restaurants = useSelector(state => state.restaurants.list);
  const currentUser = useSelector(state => state.auth.currentUser);
  const isAdmin = currentUser?.role === 'admin';
  const restaurant = restaurants.find(r => r.id === parseInt(id));

  const [showAddForm, setShowAddForm] = useState(false);
  const [newDish, setNewDish] = useState({ name: '', price: '', image: '' });
  const [editingDish, setEditingDish] = useState(null);

  if (!restaurant) return <p>Ресторан не найден</p>;

  const handleAddDish = () => {
    if (!newDish.name.trim() || !newDish.price) return alert('Заполните название и цену');
    dispatch(addDish({
      restaurantId: restaurant.id,
      dish: {
        id: Date.now(),
        name: newDish.name.trim(),
        price: Number(newDish.price),
        image: newDish.image.trim() || 'https://i.pinimg.com/736x/52/eb/0d/52eb0d5cc13cae10554084d816a65d94.jpg',
      }
    }));
    setNewDish({ name: '', price: '', image: '' });
    setShowAddForm(false);
  };

  const handleUpdateDish = () => {
    dispatch(updateDish({ restaurantId: restaurant.id, dish: { ...editingDish, price: Number(editingDish.price) } }));
    setEditingDish(null);
  };

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px" }}>
      <Link to="/restaurants" style={{ display: "inline-block", marginBottom: "20px", color: "#666", textDecoration: "none" }}>
        ← Назад
      </Link>
      <div style={{ display: "flex", gap: "20px", alignItems: "center", background: "#fafafa", padding: "20px", borderRadius: "16px", marginBottom: "30px" }}>
        <img src={restaurant.image} alt={restaurant.name} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "12px" }} />
        <div>
          <h2 style={{ margin: "0 0 8px 0", fontSize: "24px" }}>{restaurant.name}</h2>
          <div style={{ display: "flex", gap: "10px" }}>
            <span style={{ fontSize: "13px", background: "#e8e8e8", padding: "4px 12px", borderRadius: "20px" }}>{restaurant.category}</span>
            <span style={{ fontSize: "13px", background: "#fff0db", padding: "4px 12px", borderRadius: "20px" }}>★ {restaurant.rating}</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h3 style={{ fontSize: "20px", fontWeight: "600", margin: 0 }}>🍽️ Меню</h3>
        {isAdmin && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            style={{
              padding: "8px 20px",
              background: showAddForm ? "#888" : "#2c7a4d",
              color: "white", border: "none", borderRadius: "8px",
              cursor: "pointer", fontSize: "14px", fontWeight: "500"
            }}
          >
            {showAddForm ? "✕ Отмена" : "＋ Добавить блюдо"}
          </button>
        )}
      </div>

      {isAdmin && showAddForm && (
        <div style={{ background: "#f0faf5", border: "1px solid #b2dfcc", borderRadius: "12px", padding: "20px", marginBottom: "20px" }}>
          <h4 style={{ margin: "0 0 16px", color: "#2c7a4d" }}>Новое блюдо</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <input type="text" placeholder="Название блюда *" value={newDish.name}
              onChange={e => setNewDish({ ...newDish, name: e.target.value })}
              style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px" }} />
            <input type="number" placeholder="Цена (tg) *" value={newDish.price}
              onChange={e => setNewDish({ ...newDish, price: e.target.value })}
              style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px" }} />
            <input type="text" placeholder="Ссылка на фото (необязательно)" value={newDish.image}
              onChange={e => setNewDish({ ...newDish, image: e.target.value })}
              style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px" }} />
            <button onClick={handleAddDish} style={{
              padding: "10px", background: "#2c7a4d", color: "white",
              border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "600"
            }}>Сохранить блюдо</button>
          </div>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {restaurant.dishes?.map(dish => (
          <div key={dish.id}>
            {isAdmin && editingDish?.id === dish.id ? (
              <div style={{ background: "#fff8e1", border: "1px solid #ffe082", borderRadius: "12px", padding: "16px" }}>
                <h4 style={{ margin: "0 0 12px", color: "#e65100" }}>Редактирование</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <input type="text" value={editingDish.name}
                    onChange={e => setEditingDish({ ...editingDish, name: e.target.value })}
                    style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px" }} />
                  <input type="number" value={editingDish.price}
                    onChange={e => setEditingDish({ ...editingDish, price: e.target.value })}
                    style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px" }} />
                  <input type="text" value={editingDish.image}
                    onChange={e => setEditingDish({ ...editingDish, image: e.target.value })}
                    placeholder="Ссылка на фото"
                    style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px" }} />
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button onClick={handleUpdateDish} style={{ flex: 1, padding: "10px", background: "#2c7a4d", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>Сохранить</button>
                    <button onClick={() => setEditingDish(null)} style={{ flex: 1, padding: "10px", background: "#f0f0f0", border: "none", borderRadius: "8px", cursor: "pointer" }}>Отмена</button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "12px", border: "1px solid #eee", borderRadius: "12px" }}>
                <img src={dish.image} alt={dish.name} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "10px" }} />
                <div style={{ flex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>{dish.name}</span>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#2c7a4d" }}>{dish.price} tg</span>
                </div>
                {isAdmin ? (
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button onClick={() => setEditingDish({ ...dish })}
                      style={{ padding: "6px 14px", background: "#fff0db", color: "#b87a00", border: "1px solid #ffe082", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}>
                      ✏️ Изменить
                    </button>
                    <button onClick={() => dispatch(deleteDish({ restaurantId: restaurant.id, dishId: dish.id }))}
                      style={{ padding: "6px 14px", background: "#fff0f0", color: "#ff4757", border: "1px solid #ffcdd2", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}>
                      🗑️
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => dispatch(addToCart({ dish, restaurantName: restaurant.name, userLogin: currentUser.login }))}
                    style={{ padding: "8px 20px", background: "#2c7a4d", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "500" }}
                  >
                    Выбрать
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantDetails;