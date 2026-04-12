const VERSION = 1;

const defaultFilters = () => ({
    todo: "all",
    inprogress: "all",
    done: "all",
});

const defaultSort = () => ({
    todo: "newest",
    inprogress: "newest",
    done: "newest",
});

function boardStorageKey(userEmail) {
    const safe = String(userEmail || "anonymous")
        .toLowerCase()
        .replace(/[^a-z0-9@._-]/g, "_");
    return `kanban_board_v${VERSION}_${safe}`;
}

/**
 * Load persisted board: tasks, search, column filters & sort for a user.
 */
export function loadKanbanState(userEmail, fallbackTasks) {
    const defaults = {
        tasks: fallbackTasks,
        searchTerm: "",
        filterTagByColumn: defaultFilters(),
        sortOrderByColumn: defaultSort(),
    };

    if (typeof window === "undefined") {
        return defaults;
    }

    try {
        const raw = localStorage.getItem(boardStorageKey(userEmail));
        if (!raw) {
            return defaults;
        }
        const data = JSON.parse(raw);
        if (!data || typeof data !== "object") {
            return defaults;
        }

        const tasks = Array.isArray(data.tasks) ? data.tasks : fallbackTasks;

        return {
            tasks,
            searchTerm:
                typeof data.searchTerm === "string"
                    ? data.searchTerm
                    : defaults.searchTerm,
            filterTagByColumn: {
                ...defaultFilters(),
                ...(data.filterTagByColumn && typeof data.filterTagByColumn === "object"
                    ? data.filterTagByColumn
                    : {}),
            },
            sortOrderByColumn: {
                ...defaultSort(),
                ...(data.sortOrderByColumn &&
                typeof data.sortOrderByColumn === "object"
                    ? data.sortOrderByColumn
                    : {}),
            },
        };
    } catch {
        return defaults;
    }
}

/**
 * Persist full board snapshot for the current user.
 */
export function saveKanbanState(userEmail, payload) {
    if (typeof window === "undefined") {
        return;
    }
    try {
        const toStore = {
            version: VERSION,
            tasks: payload.tasks,
            searchTerm: payload.searchTerm,
            filterTagByColumn: payload.filterTagByColumn,
            sortOrderByColumn: payload.sortOrderByColumn,
        };
        localStorage.setItem(
            boardStorageKey(userEmail),
            JSON.stringify(toStore)
        );
    } catch (e) {
        console.warn("Could not save Kanban state to localStorage:", e);
    }
}
