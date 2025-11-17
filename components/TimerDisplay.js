import React from 'react';
import { Text, StyleSheet } from 'react-native';

export default function TimerDisplay({ segundos }) {
  const minutos = Math.floor(segundos / 60);
  const segundosRestantes = segundos % 60;
  const alerta = segundos < 60;

  return (
    <Text style={[styles.timer, alerta && styles.alerta]}>
      {String(minutos).padStart(2, '0')}:{String(segundosRestantes).padStart(2, '0')}
    </Text>
  );
}

const styles = StyleSheet.create({
  timer: { fontSize: 48, marginBottom: 20 },
  alerta: { color: 'red' }
});