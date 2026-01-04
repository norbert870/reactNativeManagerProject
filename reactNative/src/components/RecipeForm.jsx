import { View, TextInput, Button } from 'react-native';

export default function RecipeForm({ currentRecipe, onChange, onSave, onCancel, editMode }) {
  return (
    <View>
      <TextInput
        placeholder="Tytuł"
        value={currentRecipe.title}
        onChangeText={t => onChange({ ...currentRecipe, title: t })}
      />
      <TextInput
        placeholder="Opis"
        value={currentRecipe.description}
        onChangeText={t => onChange({ ...currentRecipe, description: t })}
      />
      <Button title={editMode ? 'Zapisz' : 'Dodaj'} onPress={onSave} />
      <Button title="Anuluj" onPress={onCancel} />
    </View>
  );
}
