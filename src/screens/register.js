import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Text, ActivityIndicator } from 'react-native-paper';
import { auth, firebase } from '../services/firebaseconfig';


export default function RegisterScreen({ navigation }) {
  const [fullname, setFullname] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!fullname || !username || !email || !password || !confirmPassword) {
      return Alert.alert('⚠️ Error', 'Por favor, completa todos los campos.');
    }

    if (password !== confirmPassword) {
      return Alert.alert('⚠️ Error', 'Las contraseñas no coinciden.');
    }

    setLoading(true);
    try {
      // ✅ Crear usuario en Firebase Authentication
      const userCredential = await firebase
        .auth()
        .createUserWithEmailAndPassword(email, password);

      const user = userCredential.user;

      // ✅ Guardar los datos en Firestore (colección users)
      await firebase.firestore().collection('users').doc(user.uid).set({
        email: user.email,
        fullname,
        username,
        followers: 0,
        following: 0,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      });

      Alert.alert('✅ Registro exitoso', 'Tu cuenta ha sido creada correctamente.');

      // Limpia los campos
      setFullname('');
      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

     
      navigation.navigate('login');

    } catch (error) {
      Alert.alert('❌ Error en el registro', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="headlineMedium" style={{ marginBottom: 20 }}>
        Crear cuenta 
      </Text>

      <TextInput
        label="Nombre completo"
        value={fullname}
        onChangeText={setFullname}
        style={styles.input}
      />

      <TextInput
        label="Nombre de usuario"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        style={styles.input}
      />

      <TextInput
        label="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <TextInput
        label="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TextInput
        label="Confirmar contraseña"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        style={styles.input}
      />

      {loading ? (
        <ActivityIndicator animating size="large" />
      ) : (
        <Button mode="contained" onPress={handleRegister}>
          Registrarse
        </Button>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  input: {
    marginBottom: 12,
  },
});
