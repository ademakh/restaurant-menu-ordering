import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addRestaurant, deleteRestaurant } from "../store/restaurantsSlice";
import { toggleFavorite } from "../store/favoritesSlice";
import AddRestaurantForm from "../components/AddRestaurantForm";
import SearchSection from "../components/SearchSection";
import MainContent from "../components/MainContent";

const categories = ["All", "Family", "Korean cuisine", "Bar/Pub", "Oriental cuisine", "Karaoke restaurant", "Coffee shops"];

function RestaurantsPage() {
  const dispatch = useDispatch();
  const restaurants = useSelector(state => state.restaurants.list);
  const currentUser = useSelector(state => state.auth.currentUser);
  const favoritesByUser = useSelector(state => state.favorites.byUser);
  const isAdmin = currentUser?.role === 'admin';
  const userFavorites = favoritesByUser[currentUser?.login] || [];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const isFavorite = (id) => userFavorites.some(fav => fav.id === id);

  const filteredRestaurants = restaurants.filter(r =>
    (selectedCategory === "All" || r.category === selectedCategory) &&
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page">
      <SearchSection
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryClick={setSelectedCategory}
      />
      {isAdmin && (
        <AddRestaurantForm
          addRestaurant={(r) => dispatch(addRestaurant({
            ...r, id: Date.now(),
            image: "https://i.pinimg.com/1200x/9a/2b/fe/9a2bfe2b93f349db50296dd89ee4089b.jpg",
            dishes: []
          }))}
          categories={categories.filter(c => c !== "All")}
        />
      )}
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
              {isAdmin && (
                <button className="delete-button" onClick={() => dispatch(deleteRestaurant(restaurant.id))}>
                  🗑️ Удалить
                </button>
              )}
              <button
                onClick={() => dispatch(toggleFavorite({ restaurant, userLogin: currentUser.login }))}
                style={{
                  padding: "8px 16px",
                  background: isFavorite(restaurant.id) ? "#ff4757" : "#f0f0f0",
                  color: isFavorite(restaurant.id) ? "white" : "#333",
                  border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "14px"
                }}
              >
                {isFavorite(restaurant.id) ? "❤️ В избранном" : "🤍 В избранное"}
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