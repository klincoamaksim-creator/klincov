const productName: string = "Настольная лампа";
const unitPrice: number = 1200;
const quantity: number = 2;
const discountPercent = 10;

const total = unitPrice * quantity;
const discountedTotal = total * (1 - discountPercent / 100);
const message = unitPrice < 0 || quantity < 1
    ? "Цена должна быть неотрицательной, а количество — от одной штуки."
    : productName + ": " + total + " руб., со скидкой — " + discountedTotal + " руб.";

const output = document.querySelector("#order");
if (output) {
    output.textContent = message;
}
console.log(message);

export {};
