import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ProfileTestContext = createContext();

export const ProfileTestProvider = ({ children }) => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const STORAGE_KEY = '@mindsync_profile_test';

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setStep(parsed.step || 1);
          setAnswers(parsed.answers || {});
        }
      } catch (err) {
        console.log('Load profile test error', err);
      }
    };
    load();
  }, []);

  const save = async (newState) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
    } catch (err) {
      console.log('Save profile test error', err);
    }
  };

  const updateAnswer = (key, value) => {
    const updated = { ...answers, [key]: value };
    setAnswers(updated);
    save({ step, answers: updated });
  };

  const nextStep = () => {
    const s = Math.min(3, step + 1);
    setStep(s);
    save({ step: s, answers });
  };

  const prevStep = () => {
    const s = Math.max(1, step - 1);
    setStep(s);
    save({ step: s, answers });
  };

  const resetTest = async () => {
    setStep(1);
    setAnswers({});
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  return (
    <ProfileTestContext.Provider value={{ step, answers, updateAnswer, nextStep, prevStep, resetTest }}>
      {children}
    </ProfileTestContext.Provider>
  );
};
