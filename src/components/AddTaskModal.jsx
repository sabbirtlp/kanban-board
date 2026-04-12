import { useContext, useState } from "react";
import { TaskContext } from "../context/taskContext";

export default function AddTaskModal() {
    const { dispatch, editingTask, closeModal } = useContext(TaskContext);


    const [formData, setFormData] = useState(
        editingTask || {
            title: "",
            description: "",
            tag: "Design",
            date: "",
            status: "todo"
        }
    )



    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        })
    };

    const handleSubmit = (e) => {
        e.preventDefault()

        if (editingTask) {

            dispatch({
                type: "EDIT_TASK",
                payload: formData
            })

        } else {

            dispatch({
                type: "ADD_TASK",
                payload: {
                    id: Date.now(),
                    ...formData
                }
            })

        }

        closeModal()
    }
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
            <div className="max-w-2xl w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl p-6 sm:p-8 overflow-y-auto max-h-[90vh] transition-colors">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <button onClick={closeModal} className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                            </svg>
                            Back to board
                        </button>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-8">{editingTask ? "Edit Task" : "Add Task"}</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{editingTask ? "Edit your Card " : "Create a card for your board."}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 gap-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Task Title</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Wireframes"
                                className="mt-2 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder-gray-500 focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Task Subtitle / Description</label>
                            <input
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Add context or acceptance criteria"
                                className="mt-2 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder-gray-500 focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <label htmlFor="tag" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tag</label>
                            <select
                                id="tag"
                                name="tag"
                                value={formData.tag}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                            >
                                <option value="Design">Design</option>
                                <option value="Operations">Operations</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Creative">Creative</option>
                                <option value="Development">Development</option>
                                <option value="Backend">Backend</option>
                                <option value="Setup">Setup</option>
                                <option value="Infrastructure">Infrastructure</option>
                                <option value="Documentation">Documentation</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Due Date</label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                            >
                                <option value="todo">To-do</option>
                                <option value="inprogress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end mt-4">
                        <button onClick={closeModal}
                            type="button"
                            className="inline-flex items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="inline-flex items-center justify-center rounded-xl bg-gray-900 dark:bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800 dark:hover:bg-blue-700 transition-colors"
                        >
                            {editingTask ? "Save Task" : "Add Task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}