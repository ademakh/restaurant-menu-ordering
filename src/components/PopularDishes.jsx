import React from "react";

function PopularDishes({ dishes }) {
  return (
    <div className="popular-dishes">
      <h2>Popular dishes</h2>
      {dishes.map((section) => (
        <div key={section.id} className="dishes-section">
          <h3>{section.restaurantName}</h3>
          <div className="dishes-grid">
            {section.dishes.map((dish) => (
              <div key={dish.id} className="dish-card">
                <img src={dish.image} alt={dish.name} className="dish-image" />
                <div className="dish-info">
                  <h4>{dish.name}</h4>
                  <p className="dish-price">{dish.price}</p>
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