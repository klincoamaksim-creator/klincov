// TS-04. Расчёт заказов
interface OrderItem {
    id: number;
    title: string;
    unitPrice: number;
    quantity: number;
}

interface Order {
    id: number;
    customer: string;
    items: OrderItem[];
    discountPercent?: number;
}

type PriceFormatter = (value: number) => string;
type OrderPredicate = (order: Order) => boolean;

const orders: Order[] = [
    { id: 1, customer: "Анна", discountPercent: 10, items: [
        { id: 1, title: "Чай", unitPrice: 120, quantity: 2 },
        { id: 2, title: "Кружка", unitPrice: 250, quantity: 1 }
    ] },
    { id: 2, customer: "Иван", items: [
        { id: 3, title: "Кофе", unitPrice: 400, quantity: 1 },
        { id: 4, title: "Печенье", unitPrice: 80, quantity: 3 }
    ] },
    { id: 3, customer: "Ольга", discountPercent: 5, items: [
        { id: 5, title: "Мёд", unitPrice: 190, quantity: 2 },
        { id: 6, title: "Чайник", unitPrice: 750, quantity: 1 }
    ] }
];

function calculateItemTotal(item: OrderItem): number {
    return item.unitPrice * item.quantity;
}

function calculateSubtotal(items: OrderItem[]): number {
    return items.reduce((sum, item) => sum + calculateItemTotal(item), 0);
}

function applyDiscount(subtotal: number, percent = 0): number {
    if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
        throw new Error("Скидка должна быть от 0 до 100 процентов.");
    }
    return subtotal * (1 - percent / 100);
}

function formatPrice(value: number, currency = "RUB"): string {
    return value.toFixed(2) + " " + currency;
}

function formatOrder(order: Order, formatter: PriceFormatter = formatPrice): string {
    const total = applyDiscount(calculateSubtotal(order.items), order.discountPercent);
    return "#" + order.id + " " + order.customer + ": " + formatter(total);
}

function selectItems(items: OrderItem[], predicate: (item: OrderItem) => boolean): OrderItem[] {
    return items.filter(predicate);
}

function selectOrders(items: Order[], predicate: OrderPredicate): Order[] {
    return items.filter(predicate);
}

function sumValues(...values: number[]): number {
    return values.reduce((sum, value) => sum + value, 0);
}

function mapItems(items: OrderItem[], transform: (item: OrderItem) => OrderItem): OrderItem[] {
    return items.map(transform);
}

function orderCode(value: number): string;
function orderCode(value: string): string;
function orderCode(value: number | string): string {
    return typeof value === "number" ? "#" + value : value.trim().toUpperCase();
}

function formatWithOptions(options: { order: Order; formatter?: PriceFormatter }): string {
    return formatOrder(options.order, options.formatter);
}

for (const order of orders) {
    console.log(formatOrder(order), formatOrder(order, value => formatPrice(value, "руб.")));
    console.log(order.items.map(item => item.title));
    console.log(selectItems(order.items, item => calculateItemTotal(item) > 250));
    console.log(selectItems(order.items, item => item.quantity > 1));
    console.log(order.items.find(item => item.id === 1)?.title ?? "Позиция не найдена");
}
console.log("Заказы со скидкой:", selectOrders(orders, order => order.discountPercent !== undefined).length);
console.log(sumValues(), sumValues(3), sumValues(1, 2, 3));
console.log(mapItems(orders[0].items, item => ({ ...item, unitPrice: item.unitPrice + 10 })));
console.log(orderCode(1), orderCode(" a-15 "));
// Именованные поля показывают, какую роль играет каждый аргумент.
console.log(formatWithOptions({ order: orders[0], formatter: value => formatPrice(value, "руб.") }));

export {};
