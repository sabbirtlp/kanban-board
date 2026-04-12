import Header from "./Header";
import KanbanBoard from "./KanbanBoard";
import AddTaskModal from "./AddTaskModal";
import { useContext } from "react";
import { TaskContext } from "../context/taskContext";

export default function MainContent() {

    const { showModal, closeModal, editingTask, openEditModal } = useContext(TaskContext);

    const handleEdit = (task, setOpenThreeDotMenu) => {
        openEditModal(task)

        if (setOpenThreeDotMenu) {
            setOpenThreeDotMenu(false)
        }
    };

    return (
        <main className="flex-1 flex flex-col min-h-0">

            <Header />

            <KanbanBoard onEdit={handleEdit} />

            {showModal && (
                <AddTaskModal
                    closeAddTaskModal={closeModal}
                    editTask={editingTask}
                />
            )}

        </main>
    );
}