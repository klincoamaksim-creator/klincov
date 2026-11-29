const key = 'js-04-books';

export function loadBooks() {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        if (Array.isArray(data)) {
            return data.filter(title => typeof title === 'string' &&
                title.trim().length > 0 && title.length <= 80);
        }
    } catch {
        // Если данные не читаются, покажем пустой список.
    }

    return [];
}

export function saveBooks(books) {
    localStorage.setItem(key, JSON.stringify(books));
}
