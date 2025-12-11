let timestAtZero = 0;
let currentPosition = 50;

const Bun = require("bun");
const file = Bun.file("./1/input.txt");
const lines = (await file.text())
  .split("\n")
  .filter((line: string) => line.trim() !== "");

for (const line of lines) {
  const direction = line[0];
  const value = Number.parseInt(line.slice(1), 10);

  if (direction === "L") {
    if (currentPosition - value < 0) {
      currentPosition = (currentPosition - value) % 100;
      currentPosition = -currentPosition;
    } else {
      currentPosition -= value;
    }
  } else if (currentPosition + value > 99) {
    currentPosition = (currentPosition + value) % 100;
  } else {
    currentPosition += value;
  }

  if (currentPosition === 0) {
    timestAtZero += 1;
  }
}

console.log(timestAtZero);
