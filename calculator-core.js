// Funções matemáticas isoladas para facilitar os testes automatizados.
const CalculatorCore = (() => {
  function calculateResult(a, operator, b) {
    const left = Number(a);
    const right = Number(b);

    switch (operator) {
      case "+":
        return left + right;
      case "−":
        return left - right;
      case "×":
        return left * right;
      case "÷":
        return right === 0 ? null : left / right;
      default:
        return right;
    }
  }

  function formatResult(value) {
    if (!Number.isFinite(value)) return "Erro";
    return String(Number(value.toPrecision(12)));
  }

  return { calculateResult, formatResult };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = CalculatorCore;
}
