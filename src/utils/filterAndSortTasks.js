export const filterAndSortTasks = (
    tasks,
    searchTerm,
    filterTag,
    sortOrder
) => {

    const term = (searchTerm || "").toLowerCase();
    let filteredTasks = tasks.filter((task) =>
        (task.title || "").toLowerCase().includes(term)
    );

    if (filterTag !== "all") {
        const wanted = filterTag.toLowerCase();
        filteredTasks = filteredTasks.filter(
            (task) => (task.tag || "").toLowerCase() === wanted
        );
    }

    filteredTasks.sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);

        return sortOrder === "newest"
            ? dateB - dateA
            : dateA - dateB;
    });

    return filteredTasks;
};