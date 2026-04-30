import React from "react";

function PopularDishes({ dishes }) {
  return (
    <div style={{ margin: '24px 0' }}>
      <h3 style={{ color: 'var(--text)', marginBottom: '20px', fontSize: '20px', fontWeight: '700' }}>
        Popular dishes
      </h3>
      {dishes.map((section) => (
        <div key={section.id} style={{ marginBottom: '28px' }}>
          <h4 style={{
            color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600',
            textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '16px'
          }}>
            {section.restaurantName}
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px'
          }}>
            {section.dishes.map((dish) => (
              <div key={dish.id} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                overflow: 'hidden',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'default',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px var(--shadow)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ padding: '15px' }}>
                  <h3 style={{ margin: '0 0 8px', color: 'var(--text)', fontSize: '16px', fontWeight: '600' }}>
                    {dish.name}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--accent)', fontWeight: '700', fontSize: '15px' }}>
                    {dish.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default PopularDishes;