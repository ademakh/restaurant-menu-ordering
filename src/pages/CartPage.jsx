import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, clearCart } from "../store/cartSlice";
import { addOrder } from "../store/ordersSlice";

function CartPage() {
  const dispatch = useDispatch();
  const currentUser = useSelector(state => state.auth.currentUser);
  const cartByUser = useSelector(state => state.cart.byUser);
  const cart = cartByUser[currentUser?.login] || [];
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const checkout = () => {
    if (cart.length === 0) return;
    dispatch(addOrder({
      userLogin: currentUser.login,
      order: { id: Date.now(), date: new Date().toLocaleDateString(), items: [...cart], total }
    }));
    dispatch(clearCart({ userLogin: currentUser.login }));
    alert("Заказ оформлен! Спасибо за покупку!");
  };

  return (
    <div className="page" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ color: 'var(--text)', marginBottom: '20px' }}>🛒 Корзина</h2>
      {cart.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>Корзина пуста</p>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {cart.map(item => (
              <div key={item.cartId} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '14px', border: '1px solid var(--border)', borderRadius: '10px', background: 'var(--bg-card)'
              }}>
                <div>
                  <div style={{ fontWeight: '500', color: 'var(--text)' }}>{item.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.restaurantName}</div>
                </div>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <span style={{ fontWeight: '600', color: 'var(--accent)' }}>{item.price} tg</span>
                  <button onClick={() => dispatch(removeFromCart({ cartId: item.cartId, userLogin: currentUser.login }))}
                    style={{ background: 'var(--danger)', color: 'white', border: 'none', borderRadius: '6px', padding: '4px 12px', cursor: 'pointer' }}>
                    ❌
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: '24px', padding: '16px', background: 'var(--bg-secondary)',
            borderRadius: '10px', border: '1px solid var(--border)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <h3 style={{ color: 'var(--text)', margin: 0 }}>Итого: {total} tg</h3>
            <button onClick={checkout} style={{
              padding: '12px 24px', background: 'var(--accent)', color: 'white',
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: '700'
            }}>
              Оформить заказ
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;