const list = document.querySelector('#books');
const empty = document.querySelector('#empty');

export function renderBooks(books) {
    list.replaceChildren();

    books.forEach((title, index) => {
        const item = document.createElement('li');
        item.textContent = title;

        const button = document.createElement('button');
        button.textContent = 'Удалить';
        button.dataset.index = index;

        item.append(button);
        list.append(item);
    });

    empty.hidden = books.length > 0;
}
