const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const resultInput = document.getElementById('result');
const errorEl = document.getElementById('error');

const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Update length value display when slider moves
lengthSlider.addEventListener('input', () => {
  lengthValue.textContent = lengthSlider.value;
});

// Generate password on button click
generateBtn.addEventListener('click', generatePassword);

// Copy password to clipboard
copyBtn.addEventListener('click', () => {
  if (!resultInput.value) return;
  navigator.clipboard.writeText(resultInput.value).then(() => {
    copyBtn.textContent = '✅';
    setTimeout(() => (copyBtn.textContent = '📋'), 1000);
  });
});

function generatePassword() {
  const length = parseInt(lengthSlider.value);
  const includeUppercase = uppercaseCheck.checked;
  const includeLowercase = lowercaseCheck.checked;
  const includeNumbers = numbersCheck.checked;
  const includeSymbols = symbolsCheck.checked;

  // Validation: at least one option must be checked
  if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
    errorEl.textContent = 'Please select at least one character type.';
    resultInput.value = '';
    return;
  }

  errorEl.textContent = '';

  let charPool = '';
  if (includeUppercase) charPool += UPPERCASE_CHARS;
  if (includeLowercase) charPool += LOWERCASE_CHARS;
  if (includeNumbers) charPool += NUMBER_CHARS;
  if (includeSymbols) charPool += SYMBOL_CHARS;

  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charPool.length);
    password += charPool[randomIndex];
  }

  resultInput.value = password;
}

// Generate a default password on page load
generatePassword();