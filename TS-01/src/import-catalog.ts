// TS-06. Импорт каталога
interface Product {
    id: number;
    name: string;
    price: number;
    available: boolean;
    category?: string;
}

const storageKey = "ts-06-catalog";

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProduct(value: unknown): value is Product {
    return isRecord(value)
        && typeof value.id === "number" && Number.isInteger(value.id) && value.id > 0
        && typeof value.name === "string" && value.name.trim().length > 0
        && typeof value.price === "number" && Number.isFinite(value.price) && value.price >= 0
        && typeof value.available === "boolean"
        && (value.category === undefined || typeof value.category === "string");
}

function parseCatalog(text: string): Product[] {
    let data: unknown;
    try {
        data = JSON.parse(text);
    } catch {
        throw new Error("В тексте ошибка синтаксиса JSON.");
    }

    if (!Array.isArray(data)) {
        throw new Error("Нужен JSON-массив товаров.");
    }

    const products: Product[] = [];
    const ids = new Set<number>();
    for (const [index, item] of data.entries()) {
        if (!isProduct(item)) {
            throw new Error("Запись №" + (index + 1) + ": проверь id, название, цену, наличие и категорию.");
        }
        if (ids.has(item.id)) {
            throw new Error("Запись №" + (index + 1) + ": повторяется id " + item.id + ".");
        }
        ids.add(item.id);
        products.push(item);
    }
    return products;
}

function renderCatalog(list: Element, products: Product[]): void {
    list.replaceChildren();
    for (const product of products) {
        const item = document.createElement("li");
        const category = product.category ?? "без категории";
        const stock = product.available ? "в наличии" : "нет в наличии";
        item.textContent = product.name + " — " + product.price + " руб. (" + category + ", " + stock + ")";
        list.append(item);
    }
}

function start(): void {
    const form = document.querySelector("#import-form");
    const input = document.querySelector("#json");
    const reset = document.querySelector("#reset");
    const list = document.querySelector("#products");
    const status = document.querySelector("#status");
    if (!(form instanceof HTMLFormElement) || !(input instanceof HTMLTextAreaElement)
        || !(reset instanceof HTMLButtonElement) || !list || !status) {
        return;
    }

    try {
        const saved = localStorage.getItem(storageKey);
        if (saved !== null) {
            const products = parseCatalog(saved);
            renderCatalog(list, products);
            status.textContent = "Восстановлено товаров: " + products.length;
        }
    } catch {
        status.textContent = "Не удалось прочитать сохранённый каталог. Можно сбросить его или импортировать заново.";
    }

    form.addEventListener("submit", event => {
        event.preventDefault();
        let products: Product[];
        try {
            products = parseCatalog(input.value);
        } catch (error) {
            status.textContent = error instanceof Error ? error.message : "Ошибка импорта.";
            return;
        }

        renderCatalog(list, products);
        try {
            localStorage.setItem(storageKey, JSON.stringify(products));
            status.textContent = products.length ? "Сохранено товаров: " + products.length : "Сохранён пустой каталог.";
        } catch {
            status.textContent = "Товары показаны, но сохранить каталог не удалось.";
        }
    });

    reset.addEventListener("click", () => {
        try {
            localStorage.removeItem(storageKey);
            renderCatalog(list, []);
            status.textContent = "Каталог очищен.";
        } catch {
            status.textContent = "Не удалось очистить сохранённый каталог.";
        }
    });
}

start();
export {};
