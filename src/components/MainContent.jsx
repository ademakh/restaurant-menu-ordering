import React from 'react';
import RestaurantCard from './RestaurantCard';

function MainContent({ restaurant }) {
  return (
    <RestaurantCard restaurant={restaurant} />
  );
}

export default MainContent;