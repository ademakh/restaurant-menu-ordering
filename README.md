Project idea and purpose:
The app allows users to select a restaurant and view the menu. The goal is to make the process of selecting and booking meals easier

Target audience:
People who want to view a restaurant menu online and place orders conveniently.

Problem the application solves:
It is often difficult to quickly find a restaurant with the right menu, especially when time is limited.


 Description

Restaurant Menu Ordering is an interactive web application that allows users to explore different restaurants, view their ratings, filter by cuisine categories, and discover popular dishes. The app provides a clean and intuitive interface for restaurant browsing and management.

Features

- Authentication (admin / user roles)
- Restaurant listing with search & category filter
- Dish management (admin only: add, edit, delete)
- Favorites per user
- Cart per user
- Order history per user
- Dark / Light theme
- Data persists after page reload

Test Accounts

| Login | Password | Role |
|-------|----------|------|
| admin | admin123 | Administrator |
| user1 | 1234 | User |

> New users can register themselves

- Restaurant Management
  - View restaurant cards with images and ratings
  - Add new restaurants with name, rating, and category
  - Delete restaurants from the list
  - Search restaurants by name

- Interactive UI
  - Real-time filtering and search
  - Responsive design for mobile and desktop
  - Visual feedback on user interactions

The repository
https://github.com/ademakh/restaurant-menu-ordering.git

API

Base URL: `https://69f2f467b15130b9735360b6.mockapi.io/restaurants`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /restaurants | Get all restaurants |
| POST | /restaurants | Create restaurant |
| PUT | /restaurants/:id | Update restaurant |
| DELETE | /restaurants/:id | Delete restaurant |