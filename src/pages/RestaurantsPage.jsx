import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";

import AddRestaurantForm from "../components/AddRestaurantForm";
import SearchSection from "../components/SearchSection";
import MainContent from "../components/MainContent";

function RestaurantsPage({ restaurants, setRestaurants, favorites, toggleFavorite, isFavorite }) {
  const categories = ["All", "Family", "Korean cuisine", "Bar/Pub", "Oriental cuisine", "Karaoke restaurant", "Coffee shops"];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const addRestaurant = (restaurant) => {
    setRestaurants([...restaurants, { ...restaurant, id: Date.now(), image: "https://i.pinimg.com/1200x/9a/2b/fe/9a2bfe2b93f349db50296dd89ee4089b.jpg" }]);
  };

  const deleteRestaurant = (id) => {
    setRestaurants(restaurants.filter(r => r.id !== id));
  };

  const filteredRestaurants = restaurants.filter(r => 
    (selectedCategory === "All" || r.category === selectedCategory) &&
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page">
      <SearchSection categories={categories} selectedCategory={selectedCategory} onCategoryClick={setSelectedCategory} />

      <AddRestaurantForm addRestaurant={addRestaurant} categories={categories.filter(c => c !== "All")} />

      <input
        type="text"
        placeholder="Restaurant search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <div className="restaurants-grid">
        {filteredRestaurants.map(restaurant => (
          <div key={restaurant.id} className="restaurant-card-wrapper">
            <Link to={`/restaurants/${restaurant.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <MainContent restaurant={restaurant} />
            </Link>
            <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
              <button 
                className="delete-button" 
                onClick={() => deleteRestaurant(restaurant.id)}
              >
                🗑️ Delete
              </button>
              <button 
                onClick={() => toggleFavorite(restaurant)}
                style={{
                  padding: "8px 16px",
                  background: isFavorite && isFavorite(restaurant.id) ? "#ff4757" : "#f0f0f0",
                  color: isFavorite && isFavorite(restaurant.id) ? "white" : "#333",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                {isFavorite && isFavorite(restaurant.id) ? "❤️ В избранном" : "🤍 В избранное"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <Outlet />
    </div>
  );
}

export default RestaurantsPage;