// TS-02. Цены и наличие
const productNames: string[] = ["Чай", "Кофе", "Кружка", "Мёд", "Печенье"];
const prices: number[] = [120, 349.5, 250, 199.9, 85];
const availability: boolean[] = [true, false, true, true, false];

type ProductRow = [name: string, price: number, available: boolean];
const productRows: ProductRow[] = productNames.map((name, index) =>
    [name, prices[index], availability[index]]
);
const availableRows = productRows.filter(([, , available]) => available);
const labels = productRows.map(([name, price]) => name + " — " + price + " руб.");
const total = availableRows.reduce((sum, [, price]) => sum + price, 0);

function printStatistics(): void {
    const status: "в наличии" = "в наличии";
    console.log(labels, status + ": " + availableRows.length, "Сумма:", total.toFixed(2));
}

function invalidPrice(message: string): never {
    throw new Error(message);
}

function parsePrice(text: string): number {
    const value = Number(text);
    if (!text.trim() || !Number.isFinite(value)) {
        return invalidPrice("Нужно ввести число.");
    }
    if (value < 0) {
        return invalidPrice("Цена не может быть отрицательной.");
    }
    return value;
}

printStatistics();
for (const text of ["99.5", "-5", "abc"]) {
    try {
        console.log("Цена из строки:", parsePrice(text));
    } catch (error) {
        console.log(error instanceof Error ? error.message : error);
    }
}

export {};
