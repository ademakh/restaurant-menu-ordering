import React from "react";

function Button() {
  const handleClick = () => {
    alert("Кнопка нажата");
  };

  return (
    <button onClick={handleClick}>
      Choose
    </button>
  );
}

export default Button;