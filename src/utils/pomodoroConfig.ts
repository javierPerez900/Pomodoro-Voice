export const isValidMinutes = (n: number) =>
  typeof n === "number" && Number.isFinite(n) && n > 0;

export const isValidCycles = (n: number) =>
  typeof n === "number" && Number.isInteger(n) && n > 0;

export function configurePomodoro(response: {
  focusTime: number;
  breakTime: number;
  maxCycles: number;
  longBreakTime: number;
}) {
  if (
    typeof response.focusTime !== "number" ||
    typeof response.breakTime !== "number" ||
    typeof response.maxCycles !== "number" ||
    typeof response.longBreakTime !== "number"
  ) {
    throw new Error("No se pudo interpretar la configuración del Pomodoro.");
  }

  if (
    !isValidMinutes(response.focusTime) ||
    !isValidMinutes(response.breakTime) ||
    !isValidMinutes(response.longBreakTime)
  ) {
    throw new Error(
      "La configuración tiene tiempos inválidos (0 o negativos). Intenta de nuevo indicando todos los tiempos.",
    );
  }

  if (!isValidCycles(response.maxCycles)) {
    throw new Error(
      "La cantidad de ciclos debe ser un número entero mayor que 0.",
    );
  }

  return {
    focusTime: response.focusTime,
    breakTime: response.breakTime,
    maxCycles: response.maxCycles,
    longBreakTime: response.longBreakTime,
  };
}
