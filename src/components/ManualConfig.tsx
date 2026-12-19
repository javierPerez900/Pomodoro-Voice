import React from "react";
import { isValidMinutes, isValidCycles } from "../utils/pomodoroConfig";

interface ManualConfigProps {
  manualFocusTime: number;
  setManualFocusTime: (n: number) => void;
  manualBreakTime: number;
  setManualBreakTime: (n: number) => void;
  manualMaxCycles: number;
  setManualMaxCycles: (n: number) => void;
  manualLongBreakTime: number;
  setManualLongBreakTime: (n: number) => void;
  setManualConfig: () => void;
  setisIAUsed: (b: boolean) => void;
}

export function ManualConfig({
  manualFocusTime,
  setManualFocusTime,
  manualBreakTime,
  setManualBreakTime,
  manualMaxCycles,
  setManualMaxCycles,
  manualLongBreakTime,
  setManualLongBreakTime,
  setManualConfig,
  setisIAUsed,
}: ManualConfigProps) {
  const isFocusValid = isValidMinutes(manualFocusTime);
  const isBreakValid = isValidMinutes(manualBreakTime);
  const isCyclesValid = isValidCycles(manualMaxCycles);
  const isLongBreakValid = isValidMinutes(manualLongBreakTime);

  const isConfigValid =
    isFocusValid && isBreakValid && isCyclesValid && isLongBreakValid;

  const errorMessageClass = "mt-1 text-sm text-red-600 font-medium";

  return (
    <div className="manual-config">
      <label className="block mt-4 text-sky-700 font-semibold flex items-center gap-2">
        <span>⏰</span> Tiempo de trabajo (minutos):
        <input
          type="number"
          value={manualFocusTime}
          onChange={(e) => setManualFocusTime(Number(e.target.value))}
          className={`border ${isFocusValid ? "border-sky-300" : "border-red-500 bg-red-50"} rounded p-2 mt-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50`}
          min="1"
        />
      </label>
      {!isFocusValid && (
        <p className={errorMessageClass}>Debe ser mayor que 0.</p>
      )}

      <label className="block mt-4 text-cyan-700 font-semibold flex items-center gap-2">
        <span>☕</span> Tiempo de descanso (minutos):
        <input
          type="number"
          value={manualBreakTime}
          onChange={(e) => setManualBreakTime(Number(e.target.value))}
          className={`border ${isBreakValid ? "border-cyan-300" : "border-red-500 bg-red-50"} rounded p-2 mt-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50`}
          min="1"
        />
      </label>
      {!isBreakValid && (
        <p className={errorMessageClass}>Debe ser mayor que 0.</p>
      )}

      <label className="block mt-4 text-indigo-700 font-semibold flex items-center gap-2">
        <span>🔁</span> Ciclos antes del descanso largo:
        <input
          type="number"
          value={manualMaxCycles}
          onChange={(e) => setManualMaxCycles(Number(e.target.value))}
          className={`border ${isCyclesValid ? "border-indigo-300" : "border-red-500 bg-red-50"} rounded p-2 mt-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50`}
          min="1"
          step="1"
        />
      </label>
      {!isCyclesValid && (
        <p className={errorMessageClass}>
          Debe ser un número entero mayor que 0.
        </p>
      )}

      <label className="block mt-4 text-purple-700 font-semibold flex items-center gap-2">
        <span>🛌</span> Descanso largo (minutos):
        <input
          type="number"
          value={manualLongBreakTime}
          onChange={(e) => setManualLongBreakTime(Number(e.target.value))}
          className={`border ${isLongBreakValid ? "border-purple-300" : "border-red-500 bg-red-50"} rounded p-2 mt-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50`}
          min="1"
        />
      </label>
      {!isLongBreakValid && (
        <p className={errorMessageClass}>Debe ser mayor que 0.</p>
      )}

      <div className="mt-6 flex gap-2">
        <button
          onClick={setManualConfig}
          disabled={!isConfigValid}
          aria-disabled={!isConfigValid}
          title={
            isConfigValid
              ? undefined
              : "Corrige los campos marcados en rojo para poder aplicar"
          }
          className={`font-bold p-2 rounded w-1/2 shadow transition-colors ${
            isConfigValid
              ? "bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white"
              : "bg-gray-300 text-gray-500 border border-dashed border-gray-400 cursor-not-allowed shadow-none"
          }`}
        >
          Aplicar configuración manual
        </button>
        <button
          onClick={() => setisIAUsed(true)}
          className="bg-white border border-blue-400 text-blue-700 font-bold p-2 rounded w-1/2 hover:bg-blue-50 shadow"
        >
          Usar IA para configurar
        </button>
      </div>
    </div>
  );
}
