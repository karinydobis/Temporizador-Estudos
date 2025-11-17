import { useState, useEffect, useRef } from 'react';
import { Alert, Vibration } from 'react-native';

export function useTimer(tempoInicialEmMinutos) {
  const [segundosRestantes, setSegundosRestantes] = useState(Number(tempoInicialEmMinutos) * 60);
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoTotalEstudado, setTempoTotalEstudado] = useState(0);
  const intervalRef = useRef(null);

  // Atualiza segundos quando o tempo inicial muda
  useEffect(() => {
    const minutos = Number(tempoInicialEmMinutos);
    if (!ativo) setSegundosRestantes(minutos * 60);
  }, [tempoInicialEmMinutos]);

  // Cria e limpa o intervalo
  useEffect(() => {
    if (ativo) {
      intervalRef.current = setInterval(() => {
        setSegundosRestantes((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [ativo]);

  // Quando o tempo chega a zero
  useEffect(() => {
    if (segundosRestantes === 0 && ativo) {
      setAtivo(false);
      setSessoesCompletas((prev) => prev + 1);
      setTempoTotalEstudado((prev) => prev + Number(tempoInicialEmMinutos) * 60);

      Alert.alert('Sessão concluída', 'Parabéns! Você completou uma sessão.');
      Vibration.vibrate(1000);
    }
  }, [segundosRestantes]);

  const iniciar = () => {
    if (segundosRestantes > 0) setAtivo(true);
  };

  const pausar = () => setAtivo(false);

  const resetar = () => {
    setAtivo(false);
    setSegundosRestantes(Number(tempoInicialEmMinutos) * 60);
  };

  return {
    segundosRestantes,
    ativo,
    sessoesCompletas,
    tempoTotalEstudado,
    iniciar,
    pausar,
    resetar,
  };
}
