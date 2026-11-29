const search = document.querySelector('#search');
const reload = document.querySelector('#reload');
const status = document.querySelector('#status');
const list = document.querySelector('#posts');

let posts = [];

function renderPosts() {
    list.replaceChildren();
    const query = search.value.trim().toLowerCase();

    for (const post of posts) {
        if (post.title.toLowerCase().includes(query)) {
            const item = document.createElement('li');
            item.textContent = post.title;
            list.append(item);
        }
    }

    status.textContent = list.children.length ? '' : 'Записи не найдены.';
}

async function loadPosts() {
    reload.disabled = true;
    search.disabled = true;
    posts = [];
    list.replaceChildren();
    status.textContent = 'Загрузка…';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }

        const data = await response.json();
        if (!Array.isArray(data) || !data.every(post => typeof post?.title === 'string')) {
            throw new Error('Неожиданный формат данных');
        }

        posts = data;
        search.disabled = false;
        renderPosts();
    } catch {
        status.textContent = 'Не удалось загрузить записи. Попробуй ещё раз.';
    } finally {
        reload.disabled = false;
    }
}

search.addEventListener('input', renderPosts);
reload.addEventListener('click', loadPosts);
loadPosts();
