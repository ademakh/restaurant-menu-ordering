import React from "react";

function RestaurantCard() {
  const name = "Pizza Place";
  const rating = 5;

  const handleClick = () => {
    alert("You have chosen a restaurant");
  };
  const handleMouseEnter = () => {
    console.log("Навели на карточку");
  };
  return (
    <div onClick={handleClick}
    onMouseEnter={handleMouseEnter} >
      <h3>{name}</h3>
      <p>Рейтинг: {rating}</p>
    </div>
  );
}

export default RestaurantCard;