// TS-10. Обобщения и служебные типы
type Category = "food" | "dishes";

interface Product {
    id: number;
    name: string;
    price: number;
    category: Category;
    description?: string;
}

function first<T>(items: T[]): T | undefined {
    return items[0];
}

function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
    return object[key];
}

interface Page<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

type ProductCard = Pick<Product, "id" | "name" | "price">;
type ProductCreate = Omit<Product, "id">;
type ProductPatch = Partial<Pick<Product, "name" | "price" | "description">>;
type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

const categoryLabels: Record<Category, string> = { food: "Продукты", dishes: "Посуда" };

function makePage<T>(items: T[], page: number, pageSize: number): Page<T> {
    const start = (page - 1) * pageSize;
    return { items: items.slice(start, start + pageSize), total: items.length, page, pageSize };
}

function createProduct(id: number, input: ProductCreate): Product {
    return { ...input, id };
}

type CreateArgs = Parameters<typeof createProduct>;
type CreateOutput = ReturnType<typeof createProduct>;

function updateProduct(product: Product, patch: ProductPatch): Product {
    return { ...product, ...patch };
}

function isProduct(value: unknown): value is Product {
    return typeof value === "object" && value !== null
        && "id" in value && typeof value.id === "number" && Number.isInteger(value.id) && value.id > 0
        && "name" in value && typeof value.name === "string" && value.name.trim().length > 0
        && "price" in value && typeof value.price === "number" && Number.isFinite(value.price) && value.price >= 0
        && "category" in value && (value.category === "food" || value.category === "dishes")
        && (!("description" in value) || value.description === undefined || typeof value.description === "string");
}

function readProduct(value: unknown): Result<Product> {
    if (isProduct(value)) {
        return { ok: true, value };
    }
    return { ok: false, error: "Некорректный товар" };
}

class Store<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return [...this.items];
    }
}

const args: CreateArgs = [1, { name: "Чай", price: 200, category: "food" }];
const tea: CreateOutput = createProduct(...args);
const store = new Store<Product>();
store.add(updateProduct(tea, { price: 180 }));
store.add(createProduct(2, { name: "Кружка", price: 250, category: "dishes" }));
const cards: ProductCard[] = store.getAll().map(({ id, name, price }) => ({ id, name, price }));

for (const product of store.getAll()) {
    console.log(product.name, categoryLabels[getProperty(product, "category")]);
}
console.log("Первая карточка:", first(cards));
console.log("Страница:", makePage(cards, 1, 1));
console.log("Проверка:", readProduct(tea), readProduct({ id: 2 }));

export {};
