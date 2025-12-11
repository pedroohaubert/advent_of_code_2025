let timesAtZero = 0;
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
    const firstHit = currentPosition === 0 ? 100 : currentPosition;
    if (value >= firstHit) {
      timesAtZero += Math.floor((value - firstHit) / 100) + 1;
    }
    currentPosition = (((currentPosition - value) % 100) + 100) % 100;
  } else {
    const firstHit = currentPosition === 0 ? 100 : 100 - currentPosition;
    if (value >= firstHit) {
      timesAtZero += Math.floor((value - firstHit) / 100) + 1;
    }
    currentPosition = (currentPosition + value) % 100;
  }
}

console.log(timesAtZero);
