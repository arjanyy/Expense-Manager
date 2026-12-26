export function selectExpenses(items, category) {
  return items.filter(item => category === "Të gjitha" || item.category === category);
}

export function sumExpenses(shown) {
  return shown.reduce((total, item) => total + item.amount, 0);
}

export function isOver(total, budget) {
  return total > budget;
}
