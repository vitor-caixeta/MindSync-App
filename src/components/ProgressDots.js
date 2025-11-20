import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressDots({ step }) {
  return (
    <View style={styles.container} accessibilityRole="adjustable" accessibilityLabel={`Progresso ${step} de 3`} accessibilityHint="Mostra o progresso do teste">
      <View style={styles.row}>
        {[1,2,3].map(i => (
          <View key={i} style={[styles.dot, i<=step ? styles.active : styles.inactive]} />
        ))}
      </View>
      <Text style={styles.text}>{step} de 3</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: 12 },
  row: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  dot: { width: 14, height: 14, borderRadius: 7, marginHorizontal: 6, borderWidth: 2 },
  active: { backgroundColor: '#071f0f', borderColor: '#071f0f' },
  inactive: { backgroundColor: '#fff', borderColor: '#a6d8be' },
  text: { fontSize: 13, color: '#071f0f' }
});
