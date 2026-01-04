import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://localhost:3000/api/recipes';

const authHeader = async () => {
  const token = await AsyncStorage.getItem('token');
  return { Authorization: `Bearer ${token}` };
};

export const fetchRecipes = async () => {
  const res = await fetch(API_URL, {
    headers: await authHeader()
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.recipes;
};

export const addRecipe = async (recipe) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      ...(await authHeader()),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(recipe)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.recipe;
};

export const editRecipe = async (recipe) => {
  const res = await fetch(`${API_URL}/${recipe.id}`, {
    method: 'PUT',
    headers: {
      ...(await authHeader()),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(recipe)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.recipe;
};
