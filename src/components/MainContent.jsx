import React from 'react';
import UserInfo from './UserInfo';
import RestaurantCard from './RestaurantCard';
import Button from './Button';
import List from './List';

function MainContent() {
  return (
    <main>
      <UserInfo />
      <RestaurantCard />
      <Button />
      <List />
    </main>
  );
}

export default MainContent;