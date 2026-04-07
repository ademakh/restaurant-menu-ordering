import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import RestaurantsPage from "./pages/RestaurantsPage";
import RestaurantDetails from "./pages/RestaurantDetails";
import FavoritesPage from "./pages/FavoritesPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import './assets/style.css';

function App() {
  const [activeTab, setActiveTab] = useState("home");

  const [restaurants, setRestaurants] = useState([
    {
      id: 1,
      name: "HAYAT",
      rating: 5,
      category: "Family",
      image: "https://i.pinimg.com/1200x/cc/e7/db/cce7dbfe298e6befcb9c4c1798dc6d69.jpg",
      dishes: [
        { id: 1, name: "Pasta carbonara", image: "https://i.pinimg.com/736x/cb/71/92/cb71920af485d2ee9b4a11fd577c75a9.jpg", price: 4500 },
        { id: 2, name: "Pizza Margherita", image: "https://i.pinimg.com/736x/61/89/e1/6189e1a3f01e977cfe36ee3b3e876ca1.jpg", price: 5500 },
        { id: 3, name: "Tiramisu", image: "https://i.pinimg.com/736x/7a/8f/1e/7a8f1e6e8e8e8e8e8e8e8e8e8e8e8e8e.jpg", price: 3200 }
      ]
    },
    {
      id: 2,
      name: "ZIRA",
      rating: 4,
      category: "Family",
      image: "https://i.pinimg.com/1200x/d1/0f/13/d10f1334ff8c1aa92e3b531090575258.jpg",
      dishes: [
        { id: 1, name: "Sushi Roll", image: "https://i.pinimg.com/736x/52/eb/0d/52eb0d5cc13cae10554084d816a65d94.jpg", price: 6000 },
        { id: 2, name: "Pasta carbonara", image: "https://i.pinimg.com/736x/cb/71/92/cb71920af485d2ee9b4a11fd577c75a9.jpg", price: 4500 }
      ]
    },
    {
      id: 3,
      name: "LOVA KITCHEN",
      rating: 5,
      category: "Bar/Pub",
      image: "https://i.pinimg.com/736x/d1/4f/ad/d14fad302daca5446ce49fd765c0be97.jpg",
      dishes: [
        { id: 1, name: "Burger", image: "https://i.pinimg.com/736x/52/eb/0d/52eb0d5cc13cae10554084d816a65d94.jpg", price: 6000 },
        { id: 2, name: "French Fries", image: "https://i.pinimg.com/736x/cb/71/92/cb71920af485d2ee9b4a11fd577c75a9.jpg", price: 2500 }
      ]
    }
  ]);

  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const toggleFavorite = (restaurant) => {
    if (favorites.some(fav => fav.id === restaurant.id)) {
      setFavorites(favorites.filter(fav => fav.id !== restaurant.id));
    } else {
      setFavorites([...favorites, restaurant]);
    }
  };

  const isFavorite = (restaurantId) => {
    return favorites.some(fav => fav.id === restaurantId);
  };


  const addToCart = (dish, restaurantName) => {
    setCart([...cart, { 
      ...dish, 
      cartId: Date.now(),
      restaurantName: restaurantName 
    }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const checkout = () => {
    if (cart.length === 0) return;
    
    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price, 0)
    };
    
    setOrders([newOrder, ...orders]);
    setCart([]);
    alert("Заказ оформлен! Спасибо за покупку!");
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/restaurants">
              <Route index element={
                <RestaurantsPage 
                  restaurants={restaurants} 
                  setRestaurants={setRestaurants}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              } />
              <Route path=":id" element={
                <RestaurantDetails 
                  restaurants={restaurants}
                  addToCart={addToCart}
                />
              } />
            </Route>
            
            <Route path="/favorites" element={
              <FavoritesPage 
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            } />
            
            <Route path="/cart" element={
              <CartPage 
                cart={cart}
                removeFromCart={removeFromCart}
                checkout={checkout}
              />
            } />
            
            <Route path="/orders" element={
              <OrdersPage orders={orders} />
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;