const SILENCE_MS = 1500;

const ERROR_MESSAGES: Record<string, string> = {
  "no-speech": "No se escuchó nada. Intenta hablar de nuevo.",
  "not-allowed": "No hay permiso para usar el micrófono.",
  "service-not-allowed": "No hay permiso para usar el micrófono.",
  "audio-capture": "No se encontró ningún micrófono.",
  network: "Error de red en el reconocimiento de voz.",
};

export async function voiceCapture(): Promise<string> {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    throw new Error("Tu navegador no soporta la Web Speech API.");
  }

  return new Promise((resolve, reject) => {
    const recognition = new SpeechRecognition();
    recognition.lang = "es-ES";
    recognition.continuous = true; // No cortar en la primera pausa
    recognition.interimResults = true; // Para detectar que sigues hablando
    recognition.maxAlternatives = 1;

    let finalTranscript = "";
    let interimTranscript = "";
    let lastError: string | null = null;
    let silenceTimer: ReturnType<typeof setTimeout> | null = null;

    // Cada vez que llega voz, reinicia la cuenta atrás de silencio
    const resetSilenceTimer = () => {
      if (silenceTimer) clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => recognition.stop(), SILENCE_MS);
    };

    recognition.onresult = (event) => {
      let interim = "";

      // resultIndex apunta al primer resultado nuevo de este evento
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript + " ";
        } else {
          interim += result[0].transcript;
        }
      }

      interimTranscript = interim;
      resetSilenceTimer();
    };

    recognition.onerror = (event) => {
      // No rechazamos aquí: después de un error siempre se dispara onend
      lastError = event.error;
    };

    recognition.onend = () => {
      if (silenceTimer) clearTimeout(silenceTimer);

      const text = (finalTranscript + interimTranscript).trim();

      if (text) {
        resolve(text);
        return;
      }

      reject(
        new Error(
          lastError
            ? (ERROR_MESSAGES[lastError] ??
                `Error de reconocimiento de voz: ${lastError}`)
            : "No se capturó ningún texto.",
        ),
      );
    };

    recognition.start();
  });
}
