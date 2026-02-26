const pressedChars = [];
const output = document.getElementById('output');

document.addEventListener('keydown', (event) => {
  const char = event.key;
  if (char.length !== 1) return;
  if (!pressedChars.includes(char)) {
    pressedChars.push(char);
    output.textContent = pressedChars.join(' ');
  }
});