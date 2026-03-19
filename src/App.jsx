import React, { useState } from "react";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import AddRestaurantForm from "./components/AddRestaurantForm";
import SearchSection from "./components/SearchSection";
import PopularDishes from "./components/PopularDishes";
import './assets/style.css';

function App() {
  const categories = [
    "All",
    "Family",
    "Korean cuisine",
    "Bar/Pub",
    "Oriental cuisine",
    "Karaoke restaurant",
    "Coffee shops"
  ];

  const [restaurants, setRestaurants] = useState([
    { 
      id: 1, 
      name: "HAYAT", 
      rating: 5, 
      category: "Family",
      image: "https://i.pinimg.com/1200x/cc/e7/db/cce7dbfe298e6befcb9c4c1798dc6d69.jpg"
    },
    { 
      id: 2, 
      name: "ZIRA", 
      rating: 4, 
      category: "Family",
      image: "https://i.pinimg.com/1200x/d1/0f/13/d10f1334ff8c1aa92e3b531090575258.jpg"
    },
    { 
      id: 3, 
      name: "MARI CENTRAL CAFE", 
      rating: 5, 
      category: "Coffee shops",
      image: "https://i.pinimg.com/736x/af/b6/de/afb6de59cd10b1c7a31653aab893a7f2.jpg"
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const [popularDishes] = useState([
    {
      id: 1,
      restaurantName: "HAYAT",
      dishes: [
        { id: 1, name: "Pasta carbonara", image: "https://i.pinimg.com/736x/cb/71/92/cb71920af485d2ee9b4a11fd577c75a9.jpg", price: "4 500 tg" },
        { id: 2, name: "Pizza Margarita", image: "https://i.pinimg.com/736x/61/89/e1/6189e1a3f01e977cfe36ee3b3e876ca1.jpg", price: "5 500 tg" },
        { id: 3, name: "Tiramisu", image: "https://i.pinimg.com/1200x/0a/c6/74/0ac674ec003cdba36c0013ca83e2f366.jpg", price: "3 500 tg" },
        { id: 4, name: "Lasanga", image: "https://i.pinimg.com/736x/24/e9/79/24e9797f7206fdc92ddb864524ba373f.jpg", price: "4 900 tg" }
      ]
    }
  ]);

  const addRestaurant = (restaurant) => {
    setRestaurants([...restaurants, { 
      ...restaurant, 
      image: "https://i.pinimg.com/1200x/9a/2b/fe/9a2bfe2b93f349db50296dd89ee4089b.jpg"
    }]);
  };

  const deleteRestaurant = (id) => {
    setRestaurants(restaurants.filter((r) => r.id !== id));
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const filteredRestaurants = restaurants.filter((r) => {
    const matchesCategory = selectedCategory === "All" || r.category === selectedCategory;
    const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <Header />

      <SearchSection 
        categories={categories} 
        selectedCategory={selectedCategory}
        onCategoryClick={handleCategoryClick}
      />
      
      <AddRestaurantForm 
        addRestaurant={addRestaurant} 
        categories={categories.filter(c => c !== "All")}
      />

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
            <MainContent 
              restaurant={restaurant}
            />
            <button 
              className="delete-button"
              onClick={() => deleteRestaurant(restaurant.id)}
            >
              🗑️ Delete
            </button>
          </div>
        ))}
      </div>
      
      {filteredRestaurants.length === 0 && (
        <div className="no-results">
          Restaurant "{searchTerm}" not found
        </div>
      )}
      
      <PopularDishes dishes={popularDishes} />
      <Footer />
    </div>
  );
}

export default App;