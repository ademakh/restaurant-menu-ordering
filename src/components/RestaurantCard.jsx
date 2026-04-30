import React from "react";

function RestaurantCard({ restaurant }) {
  const renderRating = (rating) => "🌟".repeat(rating);

  return (
    <div className="restaurant-card">
      <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
        <img
          src={restaurant.image}
          alt={restaurant.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
      <div className="restaurant-info" style={{ padding: '15px' }}>
        <h3 style={{ marginBottom: '8px', color: 'var(--text)' }}>{restaurant.name}</h3>
        <p className="rating" style={{ color: 'var(--text-secondary)', margin: '4px 0' }}>
          Rating: {restaurant.rating} {renderRating(restaurant.rating)}
        </p>
        <p className="category" style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '6px' }}>
          Category: <span style={{ color: 'var(--accent)' }}>{restaurant.category}</span>
        </p>
      </div>
    </div>
  );
}

export default RestaurantCard;