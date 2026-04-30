const BASE_URL = 'https://69f2f467b15130b9735360b6.mockapi.io/restaurants';

const restaurantService = {
  getAll: async () => {
    const response = await fetch(BASE_URL);
    if (!response.ok) throw new Error('Не удалось загрузить рестораны');
    return response.json();
  },

  create: async (restaurant) => {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(restaurant),
    });
    if (!response.ok) throw new Error('Не удалось добавить ресторан');
    return response.json();
  },

  update: async (id, data) => {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Не удалось обновить ресторан');
    return response.json();
  },

  remove: async (id) => {
    const response = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Не удалось удалить ресторан');
    return response.json();
  },
};

export default restaurantService;