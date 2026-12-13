export function getTotal(expenses){
    return expenses.reduce((sum, e) => sum + e.amount, 0);
}

export function formatCedis(amount){
    return `GH₵${amount.toFixed(2)}`;
}

export const CATEGORIES = ["Groceries", "Transport", "Toiletries", "Meals", "Other"];