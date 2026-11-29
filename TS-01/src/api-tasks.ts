// TS-09. Загрузка списка задач
interface ApiTask {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

type LoadState =
    | { status: "idle" }
    | { status: "loading" }
    | { status: "success"; tasks: ApiTask[] }
    | { status: "error"; message: string };

function isApiTask(value: unknown): value is ApiTask {
    return typeof value === "object" && value !== null
        && "userId" in value && typeof value.userId === "number" && Number.isInteger(value.userId)
        && "id" in value && typeof value.id === "number" && Number.isInteger(value.id)
        && "title" in value && typeof value.title === "string"
        && "completed" in value && typeof value.completed === "boolean";
}

async function loadTasks(signal?: AbortSignal): Promise<ApiTask[]> {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10", { signal });
    if (!response.ok) {
        throw new Error("Сервер ответил с ошибкой " + response.status + ".");
    }
    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(isApiTask)) {
        throw new Error("Сервер вернул задачи в неожиданном формате.");
    }
    return data;
}

function start(): void {
    const load = document.querySelector("#load");
    const cancel = document.querySelector("#cancel");
    const filter = document.querySelector("#filter");
    const status = document.querySelector("#status");
    const list = document.querySelector("#tasks");

    if (!(load instanceof HTMLButtonElement) || !(cancel instanceof HTMLButtonElement)
        || !(filter instanceof HTMLSelectElement) || !status || !list) {
        return;
    }

    let state: LoadState = { status: "idle" };
    let controller: AbortController | undefined;

    const render = (): void => {
        load.disabled = state.status === "loading";
        cancel.disabled = state.status !== "loading";
        filter.disabled = state.status !== "success";
        list.replaceChildren();

        if (state.status === "idle") {
            status.textContent = "Нажми «Загрузить».";
        } else if (state.status === "loading") {
            status.textContent = "Загрузка…";
        } else if (state.status === "error") {
            status.textContent = state.message;
        } else {
            const tasks = state.tasks.filter(task => filter.value === "all"
                || (filter.value === "done" && task.completed) || (filter.value === "open" && !task.completed));
            status.textContent = tasks.length ? "Показано задач: " + tasks.length : "Нет задач для показа.";
            for (const task of tasks) {
                const item = document.createElement("li");
                item.textContent = (task.completed ? "✓ " : "") + task.title;
                list.append(item);
            }
        }
    };

    load.addEventListener("click", async () => {
        controller = new AbortController();
        state = { status: "loading" };
        render();
        try {
            state = { status: "success", tasks: await loadTasks(controller.signal) };
        } catch (error) {
            const message = controller.signal.aborted
                ? "Загрузка отменена."
                : "Не удалось загрузить задачи. " + (error instanceof Error ? error.message : "");
            state = { status: "error", message };
        }
        render();
    });

    cancel.addEventListener("click", () => controller?.abort());
    filter.addEventListener("change", render);
    render();
}

start();
export {};
