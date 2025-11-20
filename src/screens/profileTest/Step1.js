import React, { useContext } from 'react';
import { Text } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import OptionButton from '../../components/OptionButton';
import ProgressDots from '../../components/ProgressDots';
import { ProfileTestContext } from '../../context/ProfileTestContext';

export default function Step1({ navigation }) {
  const { answers, updateAnswer, nextStep } = useContext(ProfileTestContext);

  const select = (val) => {
    updateAnswer('nivel_tecnologia', val);
    nextStep();
    navigation.navigate('Step2');
  };

  return (
    <ScreenContainer>
      <ProgressDots step={1} />
      <Text style={{ fontSize:18, fontWeight:'600', marginBottom:12 }}>Qual é o seu nível atual nas áreas de tecnologia?</Text>
      <OptionButton label="Iniciante – Estou começando" onPress={() => select('iniciante')} />
      <OptionButton label="Intermediário – Já pratico e quero evoluir" onPress={() => select('intermediario')} />
      <OptionButton label="Avançado – Busco aprimorar experiência" onPress={() => select('avancado')} />
    </ScreenContainer>
  );
}
