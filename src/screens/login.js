import React, {useState} from 'react'
import {View,StyleSheet, Alert} from 'react-native';
import {TextInput, Button , Text , ActivityIndicator} from 'react-native-paper';
import {auth} from '../services/firebaseconfig'

export default function login({navigation}){
    const [email,setEmail] = useState('');
    const [password,setPassword]= useState('');
    const [loading,setLoading] = useState(false);

    const handlelogin = async () => {
        if (!email || !password){
            return Alert.alert('Error', 'porfavor, ingresa tu correo y contraseña');

        }
        setLoading(true);

        try {
            //inicio de sesion Firebase AUTH

            const userCredential = await auth().signInWithEmailAndPassword(email,password)
            const user = userCredential.user;

            Alert.alert('Sesion Iniciada',user.email);
            navigation.navigate('home');


        } catch (error) {
            let mensaje = 'Error al iniciar sesión.';
           if (error.code === 'auth/user-not-found') mensaje = 'Usuario no encontrado.';
           if (error.code === 'auth/wrong-password') mensaje = 'Contraseña incorrecta.';
           Alert.alert('❌ Error', mensaje);
        }finally{
            setLoading(false);
        }
    };

    return(
         <View style={styles.container}>
      <Text variant="headlineMedium" style={{ marginBottom: 20 }}>
        Iniciar sesión 🔑
      </Text>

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

      {loading ? (
        <ActivityIndicator animating size="large" />
      ) : (
        <Button mode="contained" onPress={handlelogin}>
          Entrar
        </Button>
      )}

      <Button
        mode="text"
        onPress={() => navigation.navigate('Register')}
        style={{ marginTop: 10 }}
      >
        ¿No tienes cuenta? Regístrate aquí
      </Button>
    </View>
    )
    
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  input: {
    marginBottom: 12,
  },
});