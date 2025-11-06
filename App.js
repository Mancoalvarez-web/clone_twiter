import React, { useEffect } from 'react';
import { Text, View, Button } from 'react-native';
import auth from '@react-native-firebase/auth';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Register from './src/screens/register';
import login from './src/screens/login';
import home from './src/screens/home'

const Stack = createNativeStackNavigator();

const LoginScreen = ({ navigation }) => {
  // Función para iniciar sesión
  const validar = async () => {
    try {
      const verficar = await auth().signInWithEmailAndPassword(
        'sherick1410@gmail.com',
        '123456'
      );
      console.log('✅ Usuario autenticado:', verficar.user.email);
    } catch (error) {
      console.log('❌ Error al iniciar sesión:', error.message);
    }
  };

  // Se ejecuta al abrir la app
  useEffect(() => {
    validar();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
      }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>🔥 Prueba Firebase</Text>

      <Button title="Iniciar sesión" onPress={validar} />
      <View style={{ height: 10 }} />
      <Button
        title="Ir a registro"
        onPress={() => navigation.navigate('Register')}
      />
    </View>
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="login">
        {/* Pantalla de registro */}
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ title: 'Registro de usuario' }}
        />
        <Stack.Screen
          name="login"
          component={login}
          options={{ title: 'Inicio de sesión' }}
        />
        <Stack.Screen
        name="home"
        component={home}
        options={{tittle: 'Casita'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
