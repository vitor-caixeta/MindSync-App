import React, { useContext } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import OptionButton from '../../components/OptionButton';
import ProgressDots from '../../components/ProgressDots';
import { ProfileTestContext } from '../../context/ProfileTestContext';

export default function Step2({ navigation }) {
  const { answers, updateAnswer, nextStep, prevStep } = useContext(ProfileTestContext);

  if (!answers.nivel_tecnologia) {
    navigation.replace('Step1');
    return null;
  }

  const select = (val) => {
    updateAnswer('como_prefere_aprender', val);
    nextStep();
    navigation.navigate('Step3');
  };

  return (
    <ScreenContainer>
      <ProgressDots step={2} />
      <Text style={{ fontSize:18, fontWeight:'600', marginBottom:12 }}>Como você prefere aprender?</Text>
      <OptionButton label="Aulas estruturadas e tutoriais" onPress={() => select('aulas_estruturadas')} />
      <OptionButton label="Projetos em grupo" onPress={() => select('projetos_em_grupo')} />
      <OptionButton label="Desafios e feedbacks rápidos" onPress={() => select('feedback_rapido')} />
      <TouchableOpacity onPress={() => { prevStep(); navigation.goBack(); }} accessibilityRole="button" style={{ marginTop:12 }}>
        <Text style={{ textDecorationLine:'underline', textAlign:'center' }}>Voltar</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}
