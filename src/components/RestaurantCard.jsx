import React from "react";

function RestaurantCard({ restaurant }) {
  const handleClick = () => {
    alert(`You have chosen the restaurant: ${restaurant.name} (${restaurant.category})`);
  };
  
  const renderRating = (rating) => {
    return "🌟".repeat(rating);
  };
  
  return (
    <div 
      className="restaurant-card"
      onClick={handleClick}
    >
      <img src={restaurant.image} alt={restaurant.name} className="restaurant-image" />
      <div className="restaurant-info">
        <h3>{restaurant.name}</h3>
        <p className="rating">Rating: {restaurant.rating} {renderRating(restaurant.rating)}</p>
        <p className="category">Category: <span>{restaurant.category}</span></p>
      </div>
    </div>
  );
}

export default RestaurantCard;