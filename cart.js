const cart = [
{ name: "Клавиатура", price: 1200, quantity: 2 },
{ name: "Мышка", price: 800, quantity: 2 },
{ name: "Коврик", price: 500, quantity: 2 }
];
function getTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  if (total >= 5000) {
    total = total * 0.9;
  }
  return total;
}
console.log(getTotal(cart));
// // 1.Цикл использовал i <= items.length вместо i < items.length, что обращалось к несуществующему элементу.
// // 2.Рассчитывалась только цена, а не price * quantity.
// // 3.Скидка применялась при сумме больше 5000 вместо суммы от 5000 включительно.
// чтоб запустить cd "C:\Users\Student\Desktop\test"
// node cart.js вот комвнда