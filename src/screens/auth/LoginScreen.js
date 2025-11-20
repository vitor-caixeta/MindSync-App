import React, { useState, useContext } from 'react';
import { Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import { AuthContext } from '../../context/AuthContext';
import MindSyncLogo from '../../components/MindSyncLogo';

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handle = () => {
    if (!email || !password) return Alert.alert('Erro', 'Preencha e-mail e senha');
    login({ email });
  };

  return (
    <ScreenContainer>
      <MindSyncLogo width={100} height={100} style={{ alignSelf:'center', marginBottom:12 }} />
      <Text style={styles.title}>Entrar</Text>

      <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} accessibilityLabel="Campo e-mail" />
      <TextInput style={styles.input} placeholder="Senha" secureTextEntry value={password} onChangeText={setPassword} accessibilityLabel="Campo senha" />

      <TouchableOpacity style={styles.button} onPress={handle} accessibilityRole="button">
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize:22, fontWeight:'700', color:'#071f0f', textAlign:'center', marginBottom:12 },
  input: { backgroundColor:'#fff', padding:12, borderRadius:10, marginBottom:12 },
  button: { backgroundColor:'#000', padding:12, borderRadius:10, alignItems:'center' },
  buttonText: { color:'#fff', fontWeight:'600' }
});
