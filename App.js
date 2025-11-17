import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Vibration } from 'react-native';
import TimerDisplay from './components/TimerDisplay';

export default function App() {
  const [tempoInicialEmMinutos, setTempoInicialEmMinutos] = useState(25);
  const [segundosRestantes, setSegundosRestantes] = useState(tempoInicialEmMinutos * 60);
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoTotalEstudado, setTempoTotalEstudado] = useState(0);

  useEffect(() => {
    let intervalo = null;
    if (ativo && segundosRestantes > 0) {
      intervalo = setInterval(() => {
        setSegundosRestantes(prev => prev - 1);
      }, 1000);
    } else if (segundosRestantes === 0) {
      Vibration.vibrate();
      setAtivo(false);
      setSessoesCompletas(prev => prev + 1);
      setTempoTotalEstudado(prev => prev + tempoInicialEmMinutos);
    }
    return () => clearInterval(intervalo);
  }, [ativo, segundosRestantes]);

  const iniciar = () => setAtivo(true);
  const pausar = () => setAtivo(false);
  const resetar = () => {
    setAtivo(false);
    setSegundosRestantes(tempoInicialEmMinutos * 60);
  };

  const atualizarMinutos = (min) => {
    const valor = parseInt(min) || 0;
    setTempoInicialEmMinutos(valor);
    setSegundosRestantes(valor * 60);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Temporizador de Estudo</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={String(tempoInicialEmMinutos)}
        onChangeText={atualizarMinutos}
      />
      <TimerDisplay segundos={segundosRestantes} />
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={iniciar}><Text>Iniciar</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={pausar}><Text>Pausar</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={resetar}><Text>Resetar</Text></TouchableOpacity>
      </View>
      <Text>Sessões completas: {sessoesCompletas}</Text>
      <Text>Tempo total estudado: {tempoTotalEstudado} min</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, width: 100, textAlign: 'center', marginBottom: 20 },
  buttons: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  button: { backgroundColor: '#ddd', padding: 10, borderRadius: 5 }
});