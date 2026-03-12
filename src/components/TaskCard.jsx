import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskCard({ task }) {

    const { dispatch, openEditModal } = useContext(TaskContext);
    const [openThreeDotMenu, setOpenThreeDotMenu] = useState(false);

    const { id, title, description, tag, date, status } = task;

    const isDone = status === "done";

    const moveTask = (newStatus) => {
        dispatch({
            type: "MOVE_TASK",
            payload: {
                id: id,
                status: newStatus
            }
        });

        setOpenThreeDotMenu(false);
    };

    const handleDeleteTask = () => {
        dispatch({
            type: "DELETE_TASK",
            payload: id
        });

        setOpenThreeDotMenu(false);
    };

    const handleEdit = () => {
        openEditModal(task);
        setOpenThreeDotMenu(false);
    };

    return (
        <div
            className={`bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow relative
            ${isDone ? "opacity-75" : ""}`}
        >

            {/* Three Dot Menu */}
            <div className="absolute top-4 right-4 text-gray-500">

                <button
                    type="button"
                    onClick={() => setOpenThreeDotMenu(!openThreeDotMenu)}
                    className="p-1 rounded-full hover:bg-gray-100 hover:text-gray-700"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 3a1.25 1.25 0 110-2.5A1.25 1.25 0 018 3zm0 6.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm0 6.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
                    </svg>
                </button>

                {openThreeDotMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 z-40">

                        <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase">
                            Move to
                        </p>

                        {status !== "todo" && (
                            <button
                                onClick={() => moveTask("todo")}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                            >
                                To-do
                            </button>
                        )}

                        {status !== "inprogress" && (
                            <button
                                onClick={() => moveTask("inprogress")}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                            >
                                In Progress
                            </button>
                        )}

                        {status !== "done" && (
                            <button
                                onClick={() => moveTask("done")}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                            >
                                Done
                            </button>
                        )}

                        <div className="border-t border-gray-100 mt-2 pt-2 space-y-1">

                            <button
                                onClick={isDone ? "" : handleEdit}
                                className={`w-full text-left px-4 py-2 
    ${isDone ? "text-gray-400 cursor-not-allowed" : "hover:bg-gray-50"}`}
                            >
                                Edit Card
                            </button>

                            <button
                                onClick={handleDeleteTask}
                                className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                            >
                                Delete Card
                            </button>

                        </div>

                    </div>
                )}

            </div>

            {/* Title */}
            <div className="mb-3">
                <h3 className="font-semibold text-gray-900 text-sm">
                    {title}
                </h3>
            </div>

            {/* Description */}
            <p className="text-xs text-gray-600 mb-4">
                {description}
            </p>

            {/* Tag */}
            <div className="flex items-center gap-2 mb-3">
                <span
                    className={`inline-block px-2.5 py-1 text-xs font-medium rounded
                    ${isDone
                            ? "bg-green-50 text-green-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                >
                    {tag}
                </span>
            </div>

            {/* Date */}
            <div className="flex items-center gap-1 text-xs text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                </svg>

                {date}
            </div>

        </div>
    );
}