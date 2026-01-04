import { FlatList, View, Text, Button } from 'react-native';

export default function RecipeList({ recipes, onEdit, onDelete, onToggleFavorite }) {
  return (
    <FlatList
      data={recipes}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <View>
          <Text>{item.title}</Text>
          <Button title="Edytuj" onPress={() => onEdit(item)} />
          <Button title="Usuń" onPress={() => onDelete(item.id)} />
          <Button
            title={item.favorite ? '★' : '☆'}
            onPress={() => onToggleFavorite(item.id)}
          />
        </View>
      )}
    />
  );
}
