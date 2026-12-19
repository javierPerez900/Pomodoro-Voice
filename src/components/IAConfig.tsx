import React from "react";
import type { AIProvider } from "../hooks/usePomodoroState";

interface IAConfigProps {
  handleVoiceCommand: () => void;
  setisIAUsed: (b: boolean) => void;
  aiProvider: AIProvider;
  setAiProvider: (p: AIProvider) => void;
  isReady: boolean;
}

const OPTIONS: { value: AIProvider; label: string }[] = [
  { value: "groq", label: "Groq (GPT-OSS 120B)" },
  { value: "local", label: "Local (Llama 1B)" },
];

export function IAConfig({
  handleVoiceCommand,
  setisIAUsed,
  aiProvider,
  setAiProvider,
  isReady,
}: IAConfigProps) {
  return (
    <div className="mt-6 flex flex-col gap-2 items-center">
      <div className="flex w-full gap-2">
        {OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setAiProvider(value)}
            aria-pressed={aiProvider === value}
            className={`flex-1 p-2 rounded text-sm font-semibold border ${
              aiProvider === value
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-blue-700 border-blue-300 hover:bg-blue-50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <button
        onClick={handleVoiceCommand}
        disabled={!isReady}
        className={`font-bold p-2 rounded w-full shadow ${
          isReady
            ? "bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white"
            : "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
        }`}
      >
        Hablar
      </button>

      <button
        onClick={() => setisIAUsed(false)}
        className="bg-white border border-blue-400 text-blue-700 font-bold p-2 rounded w-full hover:bg-blue-50 shadow"
      >
        Regresar a configuración manual
      </button>
    </div>
  );
}
