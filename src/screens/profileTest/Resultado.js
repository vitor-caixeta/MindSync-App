import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import { ProfileTestContext } from '../../context/ProfileTestContext';

export default function Resultado({ navigation }) {
  const { answers, resetTest } = useContext(ProfileTestContext);

  const recommend = () => {
    if (answers.nivel_tecnologia === 'iniciante') return 'Trilha: Fundamentos Web (HTML, CSS, JS) + Portfólio inicial';
    if (answers.nivel_tecnologia === 'intermediario') return 'Trilha: React / APIs / Projetos práticos';
    return 'Trilha: Arquitetura, performance e liderança técnica';
  };

  return (
    <ScreenContainer>
      <Text style={{ fontSize:22, fontWeight:'700', marginBottom:12 }}>Seu Resultado</Text>
      <View style={{ backgroundColor:'#fff', padding:16, borderRadius:12 }}>
        <Text style={{ fontWeight:'600' }}>Nível: <Text style={{ fontWeight:'400' }}>{answers.nivel_tecnologia || '—'}</Text></Text>
        <Text style={{ fontWeight:'600', marginTop:8 }}>Como prefere aprender: <Text style={{ fontWeight:'400' }}>{answers.como_prefere_aprender || '—'}</Text></Text>
        <Text style={{ fontWeight:'600', marginTop:8 }}>Motivação: <Text style={{ fontWeight:'400' }}>{answers.motivacao || '—'}</Text></Text>
        <Text style={{ marginTop:12, fontWeight:'600' }}>Recomendação:</Text>
        <Text style={{ marginTop:8 }}>{recommend()}</Text>
      </View>

      <TouchableOpacity style={{ backgroundColor:'#000', padding:12, borderRadius:10, marginTop:20 }} onPress={() => { resetTest(); navigation.navigate('Step1'); }} accessibilityRole="button">
        <Text style={{ color:'#fff', textAlign:'center' }}>Refazer Teste</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}
