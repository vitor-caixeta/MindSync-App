import React, { useContext } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import OptionButton from '../../components/OptionButton';
import ProgressDots from '../../components/ProgressDots';
import { ProfileTestContext } from '../../context/ProfileTestContext';

export default function Step3({ navigation }) {
  const { answers, updateAnswer, nextStep, prevStep } = useContext(ProfileTestContext);

  if (!answers.como_prefere_aprender) {
    navigation.replace('Step2');
    return null;
  }

  const select = (val) => {
    updateAnswer('motivacao', val);
    nextStep();
    navigation.navigate('Resultado');
  };

  return (
    <ScreenContainer>
      <ProgressDots step={3} />
      <Text style={{ fontSize:18, fontWeight:'600', marginBottom:12 }}>O que mais te motiva a aprender?</Text>
      <OptionButton label="Evoluir na carreira" onPress={() => select('carreira')} />
      <OptionButton label="Criar projetos pessoais" onPress={() => select('projetos')} />
      <OptionButton label="Aprender por curiosidade" onPress={() => select('curiosidade')} />
      <TouchableOpacity onPress={() => { prevStep(); navigation.goBack(); }} accessibilityRole="button" style={{ marginTop:12 }}>
        <Text style={{ textDecorationLine:'underline', textAlign:'center' }}>Voltar</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}
