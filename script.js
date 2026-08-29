// ===== Password Generator Logic =====
// Uses the Web Crypto API (crypto.getRandomValues) for secure randomness
// instead of Math.random(), which is not cryptographically safe.

const passwordOutput = document.getElementById("password-output");
const copyBtn = document.getElementById("copy-btn");
const copyMsg = document.getElementById("copy-msg");
const generateBtn = document.getElementById("generate-btn");
const errorMsg = document.getElementById("error-msg");

const lengthSlider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");

const uppercaseBox = document.getElementById("uppercase");
const lowercaseBox = document.getElementById("lowercase");
const numbersBox = document.getElementById("numbers");
const symbolsBox = document.getElementById("symbols");
const excludeAmbiguousBox = document.getElementById("exclude-ambiguous");

const strengthFill = document.getElementById("strength-fill");
const strengthText = document.getElementById("strength-text");

const CHAR_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

const AMBIGUOUS_CHARS = "0O1lI";

function removeAmbiguous(charset) {
  return charset
    .split("")
    .filter((char) => !AMBIGUOUS_CHARS.includes(char))
    .join("");
}

function getSelectedOptions() {
  return {
    uppercase: uppercaseBox.checked,
    lowercase: lowercaseBox.checked,
    numbers: numbersBox.checked,
    symbols: symbolsBox.checked,
  };
}

function buildCharacterPools(options, excludeAmbiguous) {
  const pools = [];
  Object.keys(options).forEach((key) => {
    if (options[key]) {
      let set = CHAR_SETS[key];
      if (excludeAmbiguous) set = removeAmbiguous(set);
      if (set.length > 0) pools.push(set);
    }
  });
  return pools;
}

// Generates a cryptographically secure random integer in [0, max)
function secureRandomInt(max) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

function generatePassword(length, options, excludeAmbiguous) {
  const pools = buildCharacterPools(options, excludeAmbiguous);
  if (pools.length === 0) return null;

  const fullCharset = pools.join("");
  const passwordChars = [];

  // Guarantee at least one character from each selected pool
  pools.forEach((pool) => {
    passwordChars.push(pool[secureRandomInt(pool.length)]);
  });

  // Fill the rest of the password length randomly from the combined pool
  while (passwordChars.length < length) {
    passwordChars.push(fullCharset[secureRandomInt(fullCharset.length)]);
  }

  // Shuffle so guaranteed characters aren't always at the start (Fisher-Yates)
  for (let i = passwordChars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
  }

  return passwordChars.slice(0, length).join("");
}

function calculateStrength(password, options) {
  if (!password) return { label: "--", percent: 0, color: "#e2e8f0" };

  let score = 0;
  const length = password.length;

  if (length >= 8) score++;
  if (length >= 12) score++;
  if (length >= 16) score++;
  if (options.uppercase) score++;
  if (options.lowercase) score++;
  if (options.numbers) score++;
  if (options.symbols) score++;

  if (score <= 2) return { label: "Weak", percent: 30, color: "#dc2626" };
  if (score <= 4) return { label: "Medium", percent: 60, color: "#f59e0b" };
  return { label: "Strong", percent: 100, color: "#16a34a" };
}

function updatePassword() {
  const length = parseInt(lengthSlider.value, 10);
  const options = getSelectedOptions();
  const excludeAmbiguous = excludeAmbiguousBox.checked;

  const hasAtLeastOneOption = Object.values(options).some(Boolean);

  if (!hasAtLeastOneOption) {
    errorMsg.classList.remove("hidden");
    passwordOutput.value = "";
    strengthFill.style.width = "0%";
    strengthText.textContent = "--";
    return;
  }

  errorMsg.classList.add("hidden");

  const password = generatePassword(length, options, excludeAmbiguous);
  passwordOutput.value = password || "";

  const strength = calculateStrength(password, options);
  strengthFill.style.width = `${strength.percent}%`;
  strengthFill.style.background = strength.color;
  strengthText.textContent = strength.label;
}

function copyToClipboard() {
  if (!passwordOutput.value) return;

  navigator.clipboard
    .writeText(passwordOutput.value)
    .then(() => {
      copyMsg.classList.remove("hidden");
      setTimeout(() => copyMsg.classList.add("hidden"), 1500);
    })
    .catch(() => {
      // Fallback for older browsers
      passwordOutput.select();
      document.execCommand("copy");
      copyMsg.classList.remove("hidden");
      setTimeout(() => copyMsg.classList.add("hidden"), 1500);
    });
}

// ===== Event Listeners =====
lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
  updatePassword();
});

[uppercaseBox, lowercaseBox, numbersBox, symbolsBox, excludeAmbiguousBox].forEach((box) => {
  box.addEventListener("change", updatePassword);
});

generateBtn.addEventListener("click", updatePassword);
copyBtn.addEventListener("click", copyToClipboard);

// Generate an initial password when the page loads
window.addEventListener("DOMContentLoaded", updatePassword);
