const students = [
  { name: "Ama", scores: [72, 65, 80] },
  { name: "Kofi", scores: [45, 38, 52] },
  { name: "Esi", scores: [91, 88, 95] },
  { name: "Yaw", scores: [] },
  { scores: [60, 70] },
];

const PASS_MARK = 50;

function average(scores) {
  if (scores.length === 0) {
    return 0;
  }
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}

function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 65) {
    return "B";
  } else if (score >= PASS_MARK) {
    return "C";
  } else {
    return "F";
  }
}

function hasPassed(score) {
  if (score === PASS_MARK) {
    return true;
  }
  return score > PASS_MARK;
}

function addBonus(score, bonus) {
  return score + Number(bonus);
}

function convertBonus(text) {
  const bonus = Number(text);
  if (
    (typeof text !== "number" && typeof text !== "string") ||
    (typeof text === "string" && text.trim() === "") ||
    !Number.isFinite(bonus)
  ) {
    throw new Error(`Bonus must be a number, got: "${text}"`);
  }
  return bonus;
}

function shout(name) {
  name = name || "unknown";
  return name.toUpperCase();
}

function report(list) {
  const lines = [];
  for (const student of list) {
    const avg = average(student.scores);
    lines.push(`${shout(student.name)}: ${avg} (${getGrade(avg)})`);
  }
  const count = lines.length;
  lines.push(`${count} students`);
  return lines.join("\n");
}

function typedBonus(bonus) {
  return addBonus(72, convertBonus(bonus));
}

try {
  console.log(report(students));
} catch (error) {
  console.error(`Could not generate report: ${error.message}`);
}

try {
  console.log(`Ama with a ${typedBonus("10")} mark bonus:`, addBonus(72, typedBonus("10")));
} catch (error) {
  console.error(`Could not convert typed bonus: ${error.message}`);
}
console.log("Did 50 pass?", hasPassed(50));