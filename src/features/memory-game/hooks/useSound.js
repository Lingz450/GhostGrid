import { useCallback, useRef } from 'react';

// Encapsulated sound/tone system used by the memory game
export const useSound = () => {
  const audioContextRef = useRef(null);

  const getAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContextRef.current;
  };

  const playTone = useCallback((frequency, duration, type = 'sine', volume = 0.12) => {
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch {
      // Silently fail if audio is not supported
    }
  }, []);

  const playFlip = useCallback(() => playTone(800, 0.08, 'sine', 0.08), [playTone]);
  const playMatch = useCallback(() => {
    playTone(523, 0.12, 'sine', 0.1);
    setTimeout(() => playTone(659, 0.12, 'sine', 0.1), 80);
    setTimeout(() => playTone(784, 0.15, 'sine', 0.1), 160);
  }, [playTone]);

  const playMismatch = useCallback(() => playTone(200, 0.2, 'square', 0.06), [playTone]);

  const playWin = useCallback(() => {
    [523, 587, 659, 698, 784, 880, 988, 1047].forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.25, 'sine', 0.08), i * 70);
    });
  }, [playTone]);

  const playCombo = useCallback(() => {
    playTone(1047, 0.12, 'sine', 0.12);
    setTimeout(() => playTone(1319, 0.12, 'sine', 0.12), 70);
  }, [playTone]);

  const playAchievement = useCallback(() => {
    [784, 988, 1175, 1568].forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.2, 'sine', 0.1), i * 90);
    });
  }, [playTone]);

  return { playFlip, playMatch, playMismatch, playWin, playCombo, playAchievement };
};

