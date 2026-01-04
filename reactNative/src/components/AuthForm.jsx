import { View, TextInput, Button } from 'react-native';

export default function AuthForm({
  isRegistering, email, password,
  onEmailChange, onPasswordChange,
  onSubmit, onToggle
}) {
  return (
    <View>
      <TextInput placeholder="Email" value={email} onChangeText={onEmailChange} />
      <TextInput placeholder="Hasło" value={password} onChangeText={onPasswordChange} secureTextEntry />
      <Button title={isRegistering ? 'Zarejestruj' : 'Zaloguj'} onPress={onSubmit} />
      <Button title="Zmień tryb" onPress={onToggle} />
    </View>
  );
}
