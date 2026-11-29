import { loadBooks, saveBooks } from './storage.js';
import { renderBooks } from './view.js';

const form = document.querySelector('#form');
const titleInput = document.querySelector('#title');
const error = document.querySelector('#error');
const list = document.querySelector('#books');

let books = loadBooks();

function updateBooks(nextBooks) {
    try {
        saveBooks(nextBooks);
    } catch {
        error.textContent = 'Не удалось сохранить список.';
        return false;
    }

    books = nextBooks;
    renderBooks(books);
    error.textContent = '';
    return true;
}

form.addEventListener('submit', event => {
    event.preventDefault();
    const title = titleInput.value.trim();

    if (title.length < 1 || title.length > 80) {
        error.textContent = 'Введи название книги длиной от 1 до 80 символов.';
        return;
    }

    if (updateBooks([...books, title])) {
        form.reset();
    }
});

list.addEventListener('click', event => {
    const button = event.target.closest('button[data-index]');
    if (button) {
        const index = Number(button.dataset.index);
        updateBooks(books.filter((title, i) => i !== index));
    }
});

renderBooks(books);
