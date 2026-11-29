// TS-05. Состояния загрузки товаров
interface Product {
    id: number;
    title: string;
    price: number;
}

type CatalogState =
    | { status: "idle" }
    | { status: "loading"; startedAt: number }
    | { status: "success"; products: Product[]; loadedAt: number }
    | { status: "error"; message: string; retryable: boolean }
    | { status: "empty"; loadedAt: number };

function getStateMessage(state: CatalogState): string {
    switch (state.status) {
        case "idle": return "Загрузка ещё не началась.";
        case "loading": return "Загрузка с " + new Date(state.startedAt).toLocaleTimeString();
        case "success": {
            const total = state.products.reduce((sum, product) => sum + product.price, 0);
            return "Товаров: " + state.products.length + ", сумма: " + total + " руб.";
        }
        case "error": return state.message + (state.retryable ? " Можно повторить." : " Повтор недоступен.");
        case "empty": return "В каталоге нет товаров.";
        default: {
            const unexpected: never = state;
            throw new Error("Неизвестное состояние: " + unexpected);
        }
    }
}

function formatId(id: string | number): string {
    return typeof id === "string" ? id.trim().toUpperCase() : "#" + id.toFixed(0);
}

type SearchOptions = { query: string; onlyAvailable: boolean };
function describeSearch(input: string | SearchOptions): string {
    if (typeof input === "string") {
        return "Поиск: " + input.trim();
    }
    return "Поиск: " + input.query + (input.onlyAvailable ? " (в наличии)" : " (все)");
}

type Contact = { email: string } | { phone: string };
function contactText(contact: Contact): string {
    return "email" in contact ? contact.email : contact.phone;
}

function isErrorState(state: CatalogState): state is Extract<CatalogState, { status: "error" }> {
    return state.status === "error";
}

type StockProduct = Product & { stock: number };
const tea: StockProduct = { id: 1, title: "Чай", price: 120, stock: 3 };
const states: CatalogState[] = [
    { status: "idle" },
    { status: "loading", startedAt: Date.now() },
    { status: "success", products: [tea], loadedAt: Date.now() },
    { status: "error", message: "Сбой связи.", retryable: true },
    { status: "empty", loadedAt: Date.now() }
];

for (const state of states) {
    console.log(getStateMessage(state));
    if (isErrorState(state)) {
        console.log("Повтор разрешён:", state.retryable);
    }
}
console.log(formatId(tea.id), formatId(" tea "), tea.stock);
console.log(contactText({ email: "shop@example.com" }), contactText({ phone: "12345" }));
console.log(describeSearch("чай"), describeSearch({ query: "чай", onlyAvailable: true }));
// Поле products доступно только после проверки status === "success".

export {};
