import React from 'react';
import { SafeAreaView, View, StyleSheet } from 'react-native';

export default function ScreenContainer({ children }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#D9FFF0' },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 24 }
});
