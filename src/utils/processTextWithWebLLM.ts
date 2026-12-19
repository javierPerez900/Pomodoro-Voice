import {
  CreateMLCEngine,
  MLCEngine,
  InitProgressReport,
  ChatCompletionMessageParam,
} from "@mlc-ai/web-llm";
import { POMODORO_SYSTEM_PROMPT } from "../constants/pomodoroPrompt";

export async function loadModel(
  onProgress: (progress: string) => void,
  onProgressEnd: (ProgressEnd: boolean) => void,
) {
  const initProgressCallback = (initProgress: InitProgressReport) => {
    onProgress(initProgress.text);
    if (initProgress.progress == 1) {
      onProgressEnd(true);
    }
  };
  const selectedModel = "Llama-3.2-1B-Instruct-q4f32_1-MLC"; // Modelo de WebLLM a utilizar
  // Inicializar el modelo de WebLLM
  const engine = await CreateMLCEngine(selectedModel, {
    initProgressCallback: initProgressCallback,
  });

  return engine;
}

export async function processTextWithWebLLM(
  prompt: string,
  engine: MLCEngine,
): Promise<{
  explanation: string;
  config: {
    focusTime: number;
    breakTime: number;
    maxCycles: number;
    longBreakTime: number;
  };
}> {
  const messages: ChatCompletionMessageParam[] = [
    {
      role: "system",
      content: POMODORO_SYSTEM_PROMPT,
    },
    {
      role: "user",
      content: prompt,
    },
  ];

  const schema = JSON.stringify({
    type: "object",
    properties: {
      focusTime: { type: "number" },
      breakTime: { type: "number" },
      maxCycles: { type: "integer" },
      longBreakTime: { type: "number" },
      explanation: { type: "string" },
    },
    required: [
      "focusTime",
      "breakTime",
      "maxCycles",
      "longBreakTime",
      "explanation",
    ],
  });

  const fullReply = await engine.chat.completions.create({
    messages,
    temperature: 0.2,
    response_format: { type: "json_object", schema },
  });
  const replyText = fullReply.choices[0].message.content;

  if (!replyText) {
    throw new Error("La IA no devolvió una respuesta válida.");
  }
  console.log("Respuesta de la IA:", replyText);

  const config = JSON.parse(replyText);
  const explanation =
    typeof config.explanation === "string" ? config.explanation.trim() : "";

  return { explanation, config };
}
