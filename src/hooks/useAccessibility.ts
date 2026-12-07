import { useCallback, useEffect, useState } from 'react';

export interface AccessibilitySettings {
  fontSize: 'normal' | 'large';
  dyslexiaSpacing: boolean;
  highContrast: boolean;
}

const A11Y_KEY = 'mpi_psas_a11y_v1';

const DEFAULT_A11Y: AccessibilitySettings = {
  fontSize: 'normal',
  dyslexiaSpacing: false,
  highContrast: false,
};

export function useAccessibility() {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    if (typeof window === 'undefined') return DEFAULT_A11Y;
    try {
      const raw = localStorage.getItem(A11Y_KEY);
      return raw ? { ...DEFAULT_A11Y, ...JSON.parse(raw) } : DEFAULT_A11Y;
    } catch {
      return DEFAULT_A11Y;
    }
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('a11y-large', settings.fontSize === 'large');
    html.classList.toggle('a11y-dyslexia', settings.dyslexiaSpacing);
    html.classList.toggle('a11y-high-contrast', settings.highContrast);
    localStorage.setItem(A11Y_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      if (!speechSupported || !text.trim()) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.98;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [speechSupported]
  );

  const resetAccessibility = () => setSettings(DEFAULT_A11Y);

  return {
    settings,
    setSettings,
    resetAccessibility,
    speechSupported,
    isSpeaking,
    speakText,
    stopSpeaking,
  };
}
