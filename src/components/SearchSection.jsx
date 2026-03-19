import React from "react";

function SearchSection({ categories, selectedCategory, onCategoryClick }) {
  return (
    <div className="search-section">
      <h2>Categories</h2>
      <ul className="categories-list">
        {categories.map((category, index) => (
          <li 
            key={index}
            onClick={() => onCategoryClick(category)}
            className={selectedCategory === category ? "active" : ""}
          >
            {category}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchSection;