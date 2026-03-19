import React, { useState } from "react";

function AddRestaurantForm({ addRestaurant, categories }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [category, setCategory] = useState(categories[0] || "All");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter restaurant name!");
      return;
    }

    if (!rating) {
      alert("Please enter rating!");
      return;
    }

    const ratingNum = Number(rating);
    if (ratingNum < 1 || ratingNum > 5) {
      alert("Rating must be between 1 and 5!");
      return;
    }

    addRestaurant({ 
      id: Date.now(), 
      name, 
      rating: Number(rating),
      category: category
    });

    setName("");
    setRating("");
    setCategory(categories[0] || "All");
  };

  return (
    <div className="add-restaurant-section">
      <h2>Add a restaurant</h2>
      <form onSubmit={handleSubmit} className="add-restaurant-form">
        <input
          type="text"
          placeholder="Name of the restaurant"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        
        <input
          type="number"
          placeholder="Rating (1-5)"
          value={rating}
          min="1"
          max="5"
          onChange={(e) => setRating(e.target.value)}
        />
        
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          className="category-select"
          required
        >
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        
        <button type="submit">Add a restaurant</button>
      </form>
    </div>
  );
}

export default AddRestaurantForm;