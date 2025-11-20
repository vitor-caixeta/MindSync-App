import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import MindSyncLogo from '../../components/MindSyncLogo';

export default function OnboardingScreen({ navigation }) {
  return (
    <ScreenContainer>
      <View style={styles.center}>
        <MindSyncLogo width={140} height={140} />
        <Text style={styles.title}>MindSync</Text>
        <Text style={styles.subtitle}>Conecte. Aprenda. Inspire.</Text>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')} accessibilityRole="button">
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>Não possui conta? Registre-se</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex:1, justifyContent:'center', alignItems:'center' },
  title: { fontSize:28, fontWeight:'700', color:'#071f0f', marginTop:8 },
  subtitle: { marginBottom:20 },
  button: { backgroundColor:'#000', paddingVertical:12, paddingHorizontal:36, borderRadius:10, marginTop:16 },
  buttonText: { color:'#fff', fontWeight:'600' },
  link: { marginTop:12, textDecorationLine:'underline' }
});
