// TS-03. Каталог с поставщиками
type ProductId = number;
type Contacts = { email?: string; phone?: string };
type Supplier = { name: string; country: string; contacts?: Contacts };

interface Product {
    readonly id: ProductId;
    name: string;
    category: string;
    price: number;
    available: boolean;
    tags: string[];
    supplier: Supplier;
    description?: string;
}

interface DigitalProduct extends Product {
    format: string;
}

const local: Supplier = { name: "Мастерская", country: "Россия", contacts: { email: "shop@example.com" } };
const importSupplier: Supplier = { name: "Керамика", country: "Беларусь" };
const digitalBook: DigitalProduct = {
    id: 6, name: "Рецепты чая", category: "Книги", price: 150,
    available: true, tags: ["электронная"], supplier: local, format: "PDF"
};
const products: Product[] = [
    { id: 1, name: "Чай", category: "Напитки", price: 200, available: true, tags: ["чёрный"], supplier: local, description: "Листовой чай" },
    { id: 2, name: "Кофе", category: "Напитки", price: 420, available: false, tags: ["зерно"], supplier: local },
    { id: 3, name: "Кружка", category: "Посуда", price: 300, available: true, tags: ["керамика"], supplier: importSupplier },
    { id: 4, name: "Чайник", category: "Посуда", price: 990, available: false, tags: ["керамика"], supplier: importSupplier },
    { id: 5, name: "Мёд", category: "Продукты", price: 350, available: true, tags: ["цветочный"], supplier: local },
    digitalBook
];

const availableProducts = products.filter(product => product.available);
const names = products.map(product => product.name);
console.log("Доступные товары:", availableProducts, "Названия:", names);

for (const id of [1, 3, 99]) {
    const found = products.find(product => product.id === id);
    if (!found) {
        console.log("Товар не найден:", id);
        continue;
    }

    if (id === 1) {
        found.price = 180;
    }
    console.log(found.name, found.price, found.supplier.name, found.supplier.contacts?.email ?? "Нет email");
    if (found.description !== undefined) {
        console.log(found.description);
    }
}

// Переменная с лишним полем подходит по структуре.
// Если добавить format прямо в литерал типа Product, компилятор отметит лишнее поле.
const card: Product = digitalBook;
type Delivery = { supplier: Supplier; days: number };
const delivery: Delivery = { supplier: importSupplier, days: 3 };
console.log(card.name, digitalBook.format, delivery.supplier.name, delivery.days);

export {};
