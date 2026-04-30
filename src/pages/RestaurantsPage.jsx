import React, { useState, useMemo } from "react";
import { Link, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchRestaurants, createRestaurant, removeRestaurant } from "../store/restaurantsSlice";
import { toggleFavorite } from "../store/favoritesSlice";
import AddRestaurantForm from "../components/AddRestaurantForm";
import SearchSection from "../components/SearchSection";
import MainContent from "../components/MainContent";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";

const categories = ["All", "Family", "Korean cuisine", "Bar/Pub", "Oriental cuisine", "Karaoke restaurant", "Coffee shops"];

function RestaurantsPage() {
  const dispatch = useDispatch();
  const { list: restaurants, loading, error } = useSelector(state => state.restaurants);
  const currentUser = useSelector(state => state.auth.currentUser);
  const favoritesByUser = useSelector(state => state.favorites.byUser);
  const isAdmin = currentUser?.role === 'admin';
  const userFavorites = favoritesByUser[currentUser?.login] || [];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // custom hook — загрузка данных с API
  useFetch(() => dispatch(fetchRestaurants()).unwrap());

  // custom hook — debounce поиска
  const debouncedSearch = useDebounce(searchTerm, 400);

  // useMemo для фильтрации
  const filteredRestaurants = useMemo(() => {
    return restaurants.filter(r =>
      (selectedCategory === "All" || r.category === selectedCategory) &&
      r.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [restaurants, selectedCategory, debouncedSearch]);

  const isFavorite = (id) => userFavorites.some(fav => fav.id === id);

  const handleAddRestaurant = (r) => {
    dispatch(createRestaurant({
      ...r,
      image: "https://i.pinimg.com/1200x/9a/2b/fe/9a2bfe2b93f349db50296dd89ee4089b.jpg",
      dishes: []
    }));
  };

  const handleDelete = (id) => {
    dispatch(removeRestaurant(id));
  };

  if (loading) return <Spinner text="Загружаем рестораны..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => dispatch(fetchRestaurants())} />;

  return (
    <div className="page">
      <SearchSection
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryClick={setSelectedCategory}
      />
      {isAdmin && (
        <AddRestaurantForm
          addRestaurant={handleAddRestaurant}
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

      {filteredRestaurants.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
          <p style={{ fontSize: '16px' }}>Рестораны не найдены</p>
          <p style={{ fontSize: '13px', marginTop: '8px' }}>Попробуйте изменить фильтр или поисковый запрос</p>
        </div>
      ) : (
        <div className="restaurants-grid">
          {filteredRestaurants.map(restaurant => (
            <div key={restaurant.id} className="restaurant-card-wrapper">
              <Link to={`/restaurants/${restaurant.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <MainContent restaurant={restaurant} />
              </Link>
              <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                {isAdmin && (
                  <button className="delete-button" onClick={() => handleDelete(restaurant.id)}>
                    🗑️ Удалить
                  </button>
                )}
                <button
                  onClick={() => dispatch(toggleFavorite({ restaurant, userLogin: currentUser.login }))}
                  style={{
                    padding: "8px 16px",
                    background: isFavorite(restaurant.id) ? "#ff4757" : "var(--btn-bg)",
                    color: isFavorite(restaurant.id) ? "white" : "var(--text)",
                    border: "1px solid var(--border)", borderRadius: "4px",
                    cursor: "pointer", fontSize: "14px"
                  }}
                >
                  {isFavorite(restaurant.id) ? "❤️ В избранном" : "🤍 В избранное"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Outlet />
    </div>
  );
}

export default RestaurantsPage;