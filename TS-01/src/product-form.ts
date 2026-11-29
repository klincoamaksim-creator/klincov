// TS-08. Форма каталога
interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    quantity: number;
    featured: boolean;
}

function start(): void {
    const form = document.querySelector("#product-form");
    const nameInput = document.querySelector("#name");
    const category = document.querySelector("#category");
    const price = document.querySelector("#price");
    const quantity = document.querySelector("#quantity");
    const featured = document.querySelector("#featured");
    const list = document.querySelector("#products");
    const status = document.querySelector("#status");
    const total = document.querySelector("#total");

    if (!(form instanceof HTMLFormElement) || !(nameInput instanceof HTMLInputElement)
        || !(category instanceof HTMLSelectElement) || !(price instanceof HTMLInputElement)
        || !(quantity instanceof HTMLInputElement) || !(featured instanceof HTMLInputElement)
        || !list || !status || !total) {
        return;
    }

    let products: Product[] = [];
    let nextId = 1;

    const render = (): void => {
        list.replaceChildren();
        let sum = 0;
        for (const product of products) {
            const item = document.createElement("li");
            item.textContent = (product.featured ? "★ " : "") + product.name + " (" + product.category + ") — "
                + product.quantity + " × " + product.price.toFixed(2) + " руб. ";
            item.classList.toggle("featured", product.featured);
            const remove = document.createElement("button");
            remove.textContent = "Удалить";
            remove.dataset.id = String(product.id);
            item.append(remove);
            list.append(item);
            sum += product.price * product.quantity;
        }
        total.textContent = "Позиций: " + products.length + ". Всего: " + sum.toFixed(2) + " руб.";
    };

    form.addEventListener("submit", (event: SubmitEvent) => {
        event.preventDefault();
        const name = nameInput.value.trim();
        const unitPrice = price.valueAsNumber;
        const count = quantity.valueAsNumber;

        if (!name || !category.value || !Number.isFinite(unitPrice) || unitPrice <= 0
            || !Number.isSafeInteger(count) || count <= 0 || !Number.isFinite(unitPrice * count)) {
            status.textContent = "Заполни название, категорию, положительную цену и целое количество.";
            return;
        }

        products.push({ id: nextId++, name, category: category.value, price: unitPrice, quantity: count, featured: featured.checked });
        form.reset();
        nameInput.focus();
        status.textContent = "";
        render();
    });

    list.addEventListener("click", (event: Event) => {
        if (!(event.target instanceof Element)) {
            return;
        }
        const button = event.target.closest("button[data-id]");
        if (button instanceof HTMLButtonElement) {
            const id = Number(button.dataset.id);
            products = products.filter(product => product.id !== id);
            render();
        }
    });

    render();
}

start();
export {};
