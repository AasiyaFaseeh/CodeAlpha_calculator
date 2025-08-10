const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';

function updateDisplay() {
  display.value = currentInput;
}

function calculate() {
  try {
    currentInput = eval(currentInput).toString();
  } catch {
    currentInput = 'Error';
  }
  updateDisplay();
}

function handleInput(key) {
  if (key === 'C') {
    currentInput = '';
  } else if (key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
  } else if (key === 'Enter') {
    calculate();
    return;
  } else {
    currentInput += key;
  }
  updateDisplay();
}

buttons.forEach