import { View, Button, Modal, TextInput, StyleSheet, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AuthForm from './components/AuthForm';
import RecipeForm from './components/RecipeForm';
import RecipeList from './components/RecipeList';

import { login, register, logout } from './services/authService';
import { useRecipes } from './hooks/useRecipes';

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentRecipe, setCurrentRecipe] = useState({ title: '', description: '', id: null });
  const [search, setSearch] = useState('');

  const { recipes, create, update, removeLocal, toggleFavorite } = useRecipes(user);

  useEffect(() => {
    AsyncStorage.getItem('loggedInUser').then(setUser);
  }, []);

  const submitAuth = async () => {
    try {
      isRegistering
        ? await register(email, password)
        : await login(email, password);
      setUser(email);
    } catch (e) {
      Alert.alert('Błąd', e.message);
    }
  };

  if (!user) {
    return (
      <AuthForm
        isRegistering={isRegistering}
        email={email}
        password={password}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onSubmit={submitAuth}
        onToggle={() => setIsRegistering(!isRegistering)}
      />
    );
  }

  const filtered = recipes.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput placeholder="Szukaj..." value={search} onChangeText={setSearch} />
      <RecipeList
        recipes={filtered}
        onEdit={r => { setCurrentRecipe(r); setEditMode(true); setModalVisible(true); }}
        onDelete={removeLocal}
        onToggleFavorite={toggleFavorite}
      />
      <Button title="Dodaj" onPress={() => setModalVisible(true)} />
      <Button title="Wyloguj" onPress={() => { logout(); setUser(null); }} />

      <Modal visible={modalVisible}>
        <RecipeForm
          currentRecipe={currentRecipe}
          onChange={setCurrentRecipe}
          onSave={async () => {
            editMode ? await update(currentRecipe) : await create(currentRecipe);
            setModalVisible(false);
            setEditMode(false);
          }}
          onCancel={() => setModalVisible(false)}
          editMode={editMode}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 40 }
});
