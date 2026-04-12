import { useContext } from "react";
import AddTaskModal from "../components/AddTaskModal";
import Header from "../components/Header";
import TaskCard from "../components/TaskCard";
import { TaskContext } from "../context/taskContext";

const SECTIONS = [
    { key: "todo", title: "To-do" },
    { key: "inprogress", title: "In progress" },
    { key: "done", title: "Done" },
];

export default function WorkspacePage() {
    const { state, showModal, closeModal, editingTask } =
        useContext(TaskContext);

    return (
        <main className="flex-1 flex flex-col min-h-0 min-w-0">
            <Header />

            <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            All tasks
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            List view of everything on your board
                        </p>
                    </div>

                    {SECTIONS.map(({ key, title }) => {
                        const list = state.tasks.filter((t) => t.status === key);
                        return (
                            <section key={key}>
                                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                    {title}{" "}
                                    <span className="text-gray-400 dark:text-gray-500">
                                        ({list.length})
                                    </span>
                                </h3>
                                {list.length === 0 ? (
                                    <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center border border-dashed border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 transition-colors">
                                        No tasks
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {list.map((task) => (
                                            <TaskCard key={task.id} task={task} />
                                        ))}
                                    </div>
                                )}
                            </section>
                        );
                    })}
                </div>
            </div>

            {showModal && (
                <AddTaskModal
                    closeAddTaskModal={closeModal}
                    editTask={editingTask}
                />
            )}
        </main>
    );
}
