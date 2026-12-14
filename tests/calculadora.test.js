const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateResult, formatResult } = require("../calculator-core.js");

test("realiza adição", () => assert.equal(calculateResult("2", "+", "3"), 5));
test("realiza subtração", () => assert.equal(calculateResult("9", "−", "4"), 5));
test("realiza multiplicação", () => assert.equal(calculateResult("6", "×", "7"), 42));
test("realiza divisão", () => assert.equal(calculateResult("8", "÷", "2"), 4));
test("identifica divisão por zero", () => assert.equal(calculateResult("5", "÷", "0"), null));
test("formata casas decimais sem ruído de ponto flutuante", () => {
  assert.equal(formatResult(0.1 + 0.2), "0.3");
});
