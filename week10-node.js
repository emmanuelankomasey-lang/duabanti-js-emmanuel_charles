import chalk from "chalk";
import { readFile, writeFile } from "node:fs/promises";
import { getTotal, formatCedis } from "./week10-summary.js";

const input = await readFile("input.json", "utf8");
const expenses = JSON.parse(input);

const total = getTotal(expenses);
const report = [
    "Expense Report",
    ...expenses.map((expense) =>
        `${expense.description}: ${formatCedis(expense.amount)}`
    ),
    `Total: ${formatCedis(total)}`
].join("\n");

await writeFile("expense-report.txt", report, "utf8");

console.log(chalk.green(report));