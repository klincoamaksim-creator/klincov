// TS-07. Класс каталога
interface Product {
    readonly id: number;
    name: string;
    price: number;
    stock: number;
    category?: string;
}

interface ProductCatalogContract {
    getAll(): Product[];
    getById(id: number): Product | undefined;
    add(product: Product): boolean;
    updatePrice(id: number, price: number): boolean;
    remove(id: number): boolean;
}

interface CatalogLogger {
    log(message: string): void;
}

export class ProductCatalog implements ProductCatalogContract {
    private products: Product[];

    constructor(initialProducts: Product[] = [], private logger?: CatalogLogger) {
        this.products = initialProducts.map(product => ({ ...product }));
    }

    static isValidPrice(price: number): boolean {
        return Number.isFinite(price) && price >= 0;
    }

    getAll(): Product[] {
        return this.products.map(product => ({ ...product }));
    }

    getById(id: number): Product | undefined {
        const product = this.products.find(item => item.id === id);
        return product ? { ...product } : undefined;
    }

    add(product: Product): boolean {
        if (this.getById(product.id) || !ProductCatalog.isValidPrice(product.price) || !product.name.trim()) {
            return false;
        }
        this.products.push({ ...product, name: product.name.trim() });
        this.logger?.log("Добавлен товар #" + product.id);
        return true;
    }

    updatePrice(id: number, price: number): boolean {
        const product = this.products.find(item => item.id === id);
        if (!product || !ProductCatalog.isValidPrice(price)) {
            return false;
        }
        product.price = price;
        this.logger?.log("Обновлена цена товара #" + id);
        return true;
    }

    remove(id: number): boolean {
        const index = this.products.findIndex(item => item.id === id);
        if (index === -1) {
            return false;
        }
        this.products.splice(index, 1);
        this.logger?.log("Удалён товар #" + id);
        return true;
    }

    getDisplayPrice(id: number): number | undefined {
        return this.getById(id)?.price;
    }
}

class DiscountedProductCatalog extends ProductCatalog {
    constructor(initialProducts: Product[], private discount: number) {
        super(initialProducts);
    }

    override getDisplayPrice(id: number): number | undefined {
        const price = super.getDisplayPrice(id);
        return price === undefined ? undefined : price * (1 - this.discount / 100);
    }
}

abstract class CatalogExporter {
    constructor(protected catalog: ProductCatalog) {}
    abstract export(): string;
}

class JsonCatalogExporter extends CatalogExporter {
    export(): string {
        return JSON.stringify(this.catalog.getAll());
    }
}

const initialProducts: Product[] = [
    { id: 1, name: "Чай", price: 200, stock: 3 },
    { id: 2, name: "Кружка", price: 250, stock: 5 }
];
const catalog = new ProductCatalog(initialProducts, { log: message => console.log(message) });
const honey = { id: 3, name: "Мёд", price: 300, stock: 2 };

console.log("Добавление и повтор:", catalog.add(honey), catalog.add(honey));
console.log("Поиск:", catalog.getById(3), catalog.getById(99));
console.log("Цена:", catalog.updatePrice(3, 280), catalog.updatePrice(3, -1), catalog.updatePrice(99, 100));
console.log("Удаление:", catalog.remove(3), catalog.getById(3));
console.log("Скидка:", new DiscountedProductCatalog(initialProducts, 10).getDisplayPrice(1));
console.log("JSON:", new JsonCatalogExporter(catalog).export());
