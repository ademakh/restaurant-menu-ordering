import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { addDish, deleteDish, updateDish, updateRestaurantApi } from "../store/restaurantsSlice";
import restaurantService from "../services/restaurantService";

function RestaurantDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const restaurants = useSelector(state => state.restaurants.list);
  const currentUser = useSelector(state => state.auth.currentUser);
  const isAdmin = currentUser?.role === 'admin';
  const restaurant = restaurants.find(r => r.id === id || r.id === parseInt(id));

  const [showAddForm, setShowAddForm] = useState(false);
  const [newDish, setNewDish] = useState({ name: '', price: '', image: '' });
  const [editingDish, setEditingDish] = useState(null);

  if (!restaurant) return <p style={{ color: 'var(--text)', padding: '20px' }}>Ресторан не найден</p>;

  const syncDishes = (updatedDishes) => {
    restaurantService.update(restaurant.id, { ...restaurant, dishes: updatedDishes });
  };

  const handleAddDish = () => {
    if (!newDish.name.trim() || !newDish.price) return alert('Заполните название и цену');
    const dish = {
      id: Date.now(), name: newDish.name.trim(),
      price: Number(newDish.price),
      image: newDish.image.trim() || 'https://i.pinimg.com/736x/52/eb/0d/52eb0d5cc13cae10554084d816a65d94.jpg',
    };
    const updatedDishes = [...(restaurant.dishes || []), dish];
    dispatch(addDish({ restaurantId: restaurant.id, dish }));
    syncDishes(updatedDishes);
    setNewDish({ name: '', price: '', image: '' });
    setShowAddForm(false);
  };

  const handleUpdateDish = () => {
    const updated = { ...editingDish, price: Number(editingDish.price) };
    const updatedDishes = restaurant.dishes.map(d => d.id === updated.id ? updated : d);
    dispatch(updateDish({ restaurantId: restaurant.id, dish: updated }));
    syncDishes(updatedDishes);
    setEditingDish(null);
  };

  const handleDeleteDish = (dishId) => {
    const updatedDishes = restaurant.dishes.filter(d => d.id !== dishId);
    dispatch(deleteDish({ restaurantId: restaurant.id, dishId }));
    syncDishes(updatedDishes);
  };

  const s = {
    page: { maxWidth: '700px', margin: '0 auto', padding: '20px' },
    back: { display: 'inline-block', marginBottom: '20px', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' },
    header: { display: 'flex', gap: '20px', alignItems: 'center', background: 'var(--bg-secondary)', padding: '20px', borderRadius: '16px', marginBottom: '30px', border: '1px solid var(--border)' },
    restaurantImg: { width: '80px', height: '80px', objectFit: 'cover', borderRadius: '12px' },
    restaurantName: { margin: '0 0 8px', fontSize: '24px', color: 'var(--text)' },
    tagRow: { display: 'flex', gap: '10px' },
    tag: { fontSize: '13px', background: 'var(--tag-bg)', color: 'var(--text-secondary)', padding: '4px 12px', borderRadius: '20px' },
    tagRating: { fontSize: '13px', background: 'var(--tag-rating)', color: 'var(--text)', padding: '4px 12px', borderRadius: '20px' },
    menuHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
    menuTitle: { fontSize: '20px', fontWeight: '600', margin: 0, color: 'var(--text)' },
    addBtn: { padding: '8px 20px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' },
    cancelBtn: { padding: '8px 20px', background: 'var(--btn-bg)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer' },
    addForm: { background: 'var(--success-bg)', border: '1px solid var(--success-border)', borderRadius: '12px', padding: '20px', marginBottom: '20px' },
    editForm: { background: 'var(--warning-bg)', border: '1px solid var(--warning-border)', borderRadius: '12px', padding: '16px' },
    dishRow: { display: 'flex', gap: '16px', alignItems: 'center', padding: '12px', border: '1px solid var(--border)', borderRadius: '12px', background: 'var(--bg-card)' },
    dishImg: { width: '60px', height: '60px', objectFit: 'cover', borderRadius: '10px' },
    dishName: { fontSize: '16px', fontWeight: '500', color: 'var(--text)' },
    dishPrice: { fontSize: '15px', fontWeight: '600', color: 'var(--accent)' },
    selectBtn: { padding: '8px 20px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' },
    editBtn: { padding: '6px 14px', background: 'var(--warning-bg)', color: 'var(--text)', border: '1px solid var(--warning-border)', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' },
    deleteBtn: { padding: '6px 14px', background: 'var(--bg-secondary)', color: 'var(--danger)', border: '1px solid var(--danger)', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' },
    saveBtn: { flex: 1, padding: '10px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
    cancelEditBtn: { flex: 1, padding: '10px', background: 'var(--btn-bg)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer' },
  };

  return (
    <div style={s.page}>
      <Link to="/restaurants" style={s.back}>← Назад</Link>

      <div style={s.header}>
        <img src={restaurant.image} alt={restaurant.name} style={s.restaurantImg} />
        <div>
          <h2 style={s.restaurantName}>{restaurant.name}</h2>
          <div style={s.tagRow}>
            <span style={s.tag}>{restaurant.category}</span>
            <span style={s.tagRating}>★ {restaurant.rating}</span>
          </div>
        </div>
      </div>

      <div style={s.menuHeader}>
        <h3 style={s.menuTitle}>🍽️ Меню</h3>
        {isAdmin && (
          <button onClick={() => setShowAddForm(!showAddForm)} style={showAddForm ? s.cancelBtn : s.addBtn}>
            {showAddForm ? "✕ Отмена" : "＋ Добавить блюдо"}
          </button>
        )}
      </div>

      {isAdmin && showAddForm && (
        <div style={s.addForm}>
          <h4 style={{ margin: '0 0 16px', color: 'var(--accent)' }}>Новое блюдо</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input type="text" placeholder="Название блюда *" value={newDish.name} onChange={e => setNewDish({ ...newDish, name: e.target.value })} />
            <input type="number" placeholder="Цена (tg) *" value={newDish.price} onChange={e => setNewDish({ ...newDish, price: e.target.value })} />
            <input type="text" placeholder="Ссылка на фото (необязательно)" value={newDish.image} onChange={e => setNewDish({ ...newDish, image: e.target.value })} />
            <button onClick={handleAddDish} style={s.saveBtn}>Сохранить блюдо</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {restaurant.dishes?.map(dish => (
          <div key={dish.id}>
            {isAdmin && editingDish?.id === dish.id ? (
              <div style={s.editForm}>
                <h4 style={{ margin: '0 0 12px', color: 'var(--text)' }}>✏️ Редактирование</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input type="text" value={editingDish.name} onChange={e => setEditingDish({ ...editingDish, name: e.target.value })} />
                  <input type="number" value={editingDish.price} onChange={e => setEditingDish({ ...editingDish, price: e.target.value })} />
                  <input type="text" value={editingDish.image} onChange={e => setEditingDish({ ...editingDish, image: e.target.value })} />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={handleUpdateDish} style={s.saveBtn}>Сохранить</button>
                    <button onClick={() => setEditingDish(null)} style={s.cancelEditBtn}>Отмена</button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={s.dishRow}>
                <img src={dish.image} alt={dish.name} style={s.dishImg} />
                <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={s.dishName}>{dish.name}</span>
                  <span style={s.dishPrice}>{dish.price} tg</span>
                </div>
                {isAdmin ? (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => setEditingDish({ ...dish })} style={s.editBtn}>✏️ Изменить</button>
                    <button onClick={() => handleDeleteDish(dish.id)} style={s.deleteBtn}>🗑️</button>
                  </div>
                ) : (
                  <button onClick={() => dispatch(addToCart({ dish, restaurantName: restaurant.name, userLogin: currentUser.login }))} style={s.selectBtn}>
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