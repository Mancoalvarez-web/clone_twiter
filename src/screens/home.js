import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { auth } from '../services/firebaseconfig';

export default function HomeScreen({ navigation }) {

  const handleLogout = async () => {
    await auth().signOut();
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">🏠 Bienvenido al Home</Text>
      <Text style={styles.subtitle}>La ruta funciona correctamente 🎯</Text>

      <Button
        mode="contained-tonal"
        style={{ marginTop: 20 }}
        onPress={handleLogout}
      >
        Cerrar sesión
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  subtitle: {
    marginTop: 10,
    color: '#555',
  },
});
