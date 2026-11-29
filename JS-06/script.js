const form = document.querySelector('#form');
const titleInput = document.querySelector('#title');
const amountInput = document.querySelector('#amount');
const categoryInput = document.querySelector('#category');
const error = document.querySelector('#error');
const list = document.querySelector('#expenses');
const total = document.querySelector('#total');

const categories = ['Еда', 'Транспорт', 'Другое'];
const expenses = [];

function validate(title, amountText, category) {
    if (title.length < 3 || title.length > 60) {
        return 'Описание должно содержать от 3 до 60 символов.';
    }

    if (!/^\d+$/.test(amountText) || Number(amountText) < 1 || Number(amountText) > 100000) {
        return 'Введи целую сумму от 1 до 100 000 рублей.';
    }

    if (!categories.includes(category)) {
        return 'Выбери категорию из списка.';
    }

    return '';
}

function renderExpenses() {
    list.replaceChildren();
    let sum = 0;

    expenses.forEach((expense, index) => {
        sum += expense.amount;
        const item = document.createElement('li');
        item.textContent = expense.title + ' — ' + expense.amount + ' руб. (' + expense.category + ') ';

        const button = document.createElement('button');
        button.textContent = 'Удалить';
        button.dataset.index = index;

        item.append(button);
        list.append(item);
    });

    total.textContent = 'Всего: ' + sum + ' руб.';
}

form.addEventListener('submit', event => {
    event.preventDefault();
    const title = titleInput.value.trim();
    const amountText = amountInput.value.trim();
    const category = categoryInput.value;

    error.textContent = validate(title, amountText, category);
    if (error.textContent) {
        return;
    }

    expenses.push({ title, amount: Number(amountText), category });
    form.reset();
    renderExpenses();
});

list.addEventListener('click', event => {
    const button = event.target.closest('button[data-index]');
    if (button) {
        expenses.splice(Number(button.dataset.index), 1);
        error.textContent = '';
        renderExpenses();
    }
});

renderExpenses();
