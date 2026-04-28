import React from "react";
import { useSelector } from "react-redux";

function OrdersPage() {
  const currentUser = useSelector(state => state.auth.currentUser);
  const ordersByUser = useSelector(state => state.orders.byUser);
  const orders = ordersByUser[currentUser?.login] || [];

  return (
    <div className="page" style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h2>📦 Мои заказы</h2>
      {orders.length === 0 ? (
        <p style={{ color: "#666", textAlign: "center", padding: "40px" }}>У вас пока нет заказов</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {orders.map(order => (
            <div key={order.id} style={{ border: "1px solid #eee", borderRadius: "12px", padding: "16px", background: "#fafafa" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                <span style={{ fontWeight: "bold" }}>Заказ #{order.id}</span>
                <span style={{ color: "#666" }}>{order.date}</span>
              </div>
              <div style={{ borderTop: "1px solid #eee", paddingTop: "12px" }}>
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span>{item.name}</span>
                    <span>{item.price} tg</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid #eee", marginTop: "12px", paddingTop: "12px", display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
                <span>Итого:</span>
                <span style={{ color: "#2c7a4d" }}>{order.total} tg</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;