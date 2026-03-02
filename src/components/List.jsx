import React from "react";

function List() {
  const restaurants = ["Pizza", "Burger", "Sushi"];

  const handleDoubleClick = (item) => {
    alert(`You have chosen ${item}`);
  };

  return (
    <ul>
      {restaurants.map((item, index) => (
        <li key={index}
        onDoubleClick={() => handleDoubleClick(item)}
        >
            {item}
        </li>
      ))}
    </ul>
  );
}

export default List;