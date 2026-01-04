import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { fetchRecipes, addRecipe, editRecipe } from '../services/recipeService';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useRecipes = (user) => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    if (!user) return;
    load();
  }, [user]);

  const load = async () => {
    try {
      const data = await fetchRecipes();
      setRecipes(data);
    } catch (e) {
      Alert.alert('Błąd', e.message);
    }
  };

  const create = async (recipe) => {
    const newRecipe = await addRecipe(recipe);
    setRecipes(prev => [...prev, newRecipe]);
  };

  const update = async (recipe) => {
    const updated = await editRecipe(recipe);
    setRecipes(prev =>
      prev.map(r => (r.id === updated.id ? updated : r))
    );
  };

  const removeLocal = (id) => {
    setRecipes(prev => prev.filter(r => r.id !== id));
  };

  const toggleFavorite = (id) => {
    setRecipes(prev =>
      prev.map(r => r.id === id ? { ...r, favorite: !r.favorite } : r)
    );
  };

  return { recipes, create, update, removeLocal, toggleFavorite };
};
