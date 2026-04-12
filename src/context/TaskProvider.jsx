import { useEffect, useMemo, useReducer, useState } from "react";
import tasksData from "../data/tasks.json";
import { TaskReducer } from "../TaskReducer";
import { useAuth } from "../hooks/useAuth";
import { loadKanbanState, saveKanbanState } from "../utils/kanbanStorage";
import { TaskContext } from "./taskContext";

export function TaskProvider({ children }) {
    const { user } = useAuth();

    const snapshot = useMemo(
        () => loadKanbanState(user?.email, tasksData.tasks),
        [user?.email]
    );

    const [state, dispatch] = useReducer(TaskReducer, {
        tasks: snapshot.tasks,
    });

    const [searchTerm, setSearchTerm] = useState(snapshot.searchTerm);
    const [activeMenuId, setActiveMenuId] = useState(null);

    const [filterTagByColumn, setFilterTagByColumn] = useState(
        snapshot.filterTagByColumn
    );
    const [sortOrderByColumn, setSortOrderByColumn] = useState(
        snapshot.sortOrderByColumn
    );

    const [activeDropdown, setActiveDropdown] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    // Persist tasks + board UI whenever they change.
    useEffect(() => {
        if (!user?.email) return;
        saveKanbanState(user.email, {
            tasks: state.tasks,
            searchTerm,
            filterTagByColumn,
            sortOrderByColumn,
        });
    }, [
        user?.email,
        state.tasks,
        searchTerm,
        filterTagByColumn,
        sortOrderByColumn,
    ]);

    const setFilterTagForColumn = (column, tag) => {
        setFilterTagByColumn((prev) => ({ ...prev, [column]: tag }));
    };

    const setSortOrderForColumn = (column, order) => {
        setSortOrderByColumn((prev) => ({ ...prev, [column]: order }));
    };

    const openAddModal = () => {
        setEditingTask(null);
        setShowModal(true);
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingTask(null);
    };

    return (
        <TaskContext.Provider
            value={{
                state,
                dispatch,
                showModal,
                openAddModal,
                openEditModal,
                closeModal,
                editingTask,
                searchTerm,
                setSearchTerm,
                activeMenuId,
                setActiveMenuId,
                filterTagByColumn,
                setFilterTagForColumn,
                sortOrderByColumn,
                setSortOrderForColumn,
                activeDropdown,
                setActiveDropdown,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}
