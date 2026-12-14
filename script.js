const previousOperand = document.querySelector("#previous-operand");
const currentOperand = document.querySelector("#current-operand");
const historyList = document.querySelector("#history-list");
const clearHistoryButton = document.querySelector("#clear-history");

let current = "0";
let previous = "";
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
  currentOperand.textContent = current;
  previousOperand.textContent = operator ? `${previous} ${operator}` : "";
}

function inputNumber(number) {
  if (current === "Erro" || shouldResetScreen) {
    current = number;
    shouldResetScreen = false;
  } else {
    current = current === "0" ? number : current + number;
  }
  updateDisplay();
}

function inputDecimal() {
  if (current === "Erro" || shouldResetScreen) {
    current = "0.";
    shouldResetScreen = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (current === "Erro") return;
  if (operator && !shouldResetScreen) calculate();
  previous = current;
  operator = nextOperator;
  shouldResetScreen = true;
  updateDisplay();
}

function calculateResult(a, op, b) {
  const left = Number(a);
  const right = Number(b);
  switch (op) {
    case "+": return left + right;
    case "−": return left - right;
    case "×": return left * right;
    case "÷": return right === 0 ? null : left / right;
    default: return right;
  }
}

function formatResult(value) {
  if (!Number.isFinite(value)) return "Erro";
  return String(Number(value.toPrecision(12)));
}

function addToHistory(expression, result) {
  const empty = historyList.querySelector(".empty-history");
  if (empty) empty.remove();
  const item = document.createElement("li");
  const expressionText = document.createElement("span");
  const resultText = document.createElement("strong");
  expressionText.textContent = expression;
  resultText.textContent = result;
  item.append(expressionText, resultText);
  historyList.prepend(item);
}

function calculate() {
  if (!operator || shouldResetScreen || current === "Erro") return;
  const expression = `${previous} ${operator} ${current}`;
  const result = calculateResult(previous, operator, current);
  current = result === null ? "Erro" : formatResult(result);
  addToHistory(expression, current);
  previous = "";
  operator = null;
  shouldResetScreen = true;
  updateDisplay();
}

function clearCalculator() {
  current = "0";
  previous = "";
  operator = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteLastDigit() {
  if (current === "Erro" || shouldResetScreen) {
    current = "0";
    shouldResetScreen = false;
  } else {
    current = current.length > 1 ? current.slice(0, -1) : "0";
    if (current === "-") current = "0";
  }
  updateDisplay();
}

document.querySelector(".keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.number !== undefined) inputNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);
  if (button.dataset.action === "decimal") inputDecimal();
  if (button.dataset.action === "calculate") calculate();
  if (button.dataset.action === "clear") clearCalculator();
  if (button.dataset.action === "delete") deleteLastDigit();
});

clearHistoryButton.addEventListener("click", () => {
  historyList.innerHTML = '<li class="empty-history">Suas operações aparecerão aqui.</li>';
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) inputNumber(event.key);
  else if (event.key === ".") inputDecimal();
  else if (event.key === "Enter" || event.key === "=") { event.preventDefault(); calculate(); }
  else if (event.key === "Backspace") deleteLastDigit();
  else if (event.key === "Escape") clearCalculator();
  else if (event.key === "+") chooseOperator("+");
  else if (event.key === "-") chooseOperator("−");
  else if (event.key === "*") chooseOperator("×");
  else if (event.key === "/") { event.preventDefault(); chooseOperator("÷"); }
});

updateDisplay();