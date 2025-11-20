import React, { useContext } from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { AuthContext } from '../context/AuthContext';
import MindSyncLogo from '../components/MindSyncLogo';

export default function HomeScreen({ navigation }) {
  const { logout } = useContext(AuthContext);

  return (
    <ScreenContainer>
      <MindSyncLogo width={100} height={100} style={{ alignSelf:'center', marginBottom:12 }} />
      <Text style={styles.title}>Bem-vindo(a) ao MindSync</Text>
      <Text style={styles.subtitle}>Conectamos mentes, habilidades e oportunidades.</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ProfileTest')} accessibilityRole="button">
        <Text style={styles.buttonText}>Fazer meu teste de perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { marginTop:12, backgroundColor:'#666' }]} onPress={logout} accessibilityRole="button">
        <Text style={styles.buttonText}>Sair</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize:22, fontWeight:'700', color:'#071f0f', textAlign:'center', marginBottom:8 },
  subtitle: { textAlign:'center', marginBottom:20 },
  button: { backgroundColor:'#000', padding:12, borderRadius:10, alignItems:'center' },
  buttonText: { color:'#fff' }
});
