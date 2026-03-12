import tasksData from "../data/tasks.json";
import { createContext, useReducer, useState } from "react";
import { TaskReducer } from "../TaskReducer";


export const TaskContext = createContext();

const initialState = {
    tasks: tasksData.tasks
}

export const TaskProvider = ({ children }) => {
    const [state, dispatch] = useReducer(TaskReducer, initialState)

    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [searchTerm, setSearchTerm] = useState("")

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
        <TaskContext.Provider value={{
            state,
            dispatch,
            showModal,
            openAddModal,
            openEditModal,
            closeModal,
            editingTask,
            searchTerm,
            setSearchTerm

        }}>
            {children}
        </TaskContext.Provider>
    )
}