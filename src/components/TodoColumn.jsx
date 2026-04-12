import { useContext } from "react";
import TaskCard from "./TaskCard";
import { TaskContext } from "../context/taskContext";
import { filterAndSortTasks } from "../utils/filterAndSortTasks";
import { KNOWN_TAGS } from "../data/tagColors";

export default function TodoColumn({ tasks }) {
    const {
        searchTerm,
        filterTagByColumn,
        setFilterTagForColumn,
        sortOrderByColumn,
        setSortOrderForColumn,
        activeDropdown,
        setActiveDropdown,
    } = useContext(TaskContext);

    const filterTag = filterTagByColumn.todo;
    const sortOrder = sortOrderByColumn.todo;

    const SortAndFilteredTasks = filterAndSortTasks(
        tasks,
        searchTerm,
        filterTag,
        sortOrder
    );

    return (
        <div className="flex-1 flex flex-col min-w-0 w-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-3">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        To-do
                    </h2>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-full">
                        {SortAndFilteredTasks.length}
                    </span>
                </div>

                <div className="ml-auto flex items-center gap-2">
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setActiveDropdown(
                                    activeDropdown === "todo-filter"
                                        ? null
                                        : "todo-filter"
                                )
                            }
                            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none transition-colors"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414V19a1 1 0 01-.553.894l-2 1A1 1 0 0110 20v-6.293L3.293 7.293A1 1 0 013 6.586V4z"
                                />
                            </svg>
                            Filter
                        </button>
                        <div
                            className={`absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg text-sm text-gray-700 dark:text-gray-300 py-2 z-40 transition-colors ${
                                activeDropdown === "todo-filter"
                                    ? "block"
                                    : "hidden"
                            }`}
                        >
                            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                                Filter by tag
                            </p>
                            <button
                                onClick={() => {
                                    setFilterTagForColumn("todo", "all");
                                    setActiveDropdown(null);
                                }}
                                type="button"
                                className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                All
                            </button>
                            {KNOWN_TAGS.map((tag) => (
                                <button
                                    key={tag}
                                    onClick={() => {
                                        setFilterTagForColumn("todo", tag);
                                        setActiveDropdown(null);
                                    }}
                                    type="button"
                                    className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setActiveDropdown(
                                    activeDropdown === "todo-sort"
                                        ? null
                                        : "todo-sort"
                                )
                            }
                            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none transition-colors"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 6h16M8 12h12M12 18h8"
                                />
                            </svg>
                            Sort
                        </button>
                        <div
                            className={`absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg text-sm text-gray-700 dark:text-gray-300 py-2 z-40 transition-colors ${
                                activeDropdown === "todo-sort"
                                    ? "block"
                                    : "hidden"
                            }`}
                        >
                            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                                Sort by date
                            </p>
                            <button
                                onClick={() => {
                                    setSortOrderForColumn("todo", "newest");
                                    setActiveDropdown(null);
                                }}
                                type="button"
                                className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                Newest first
                            </button>
                            <button
                                onClick={() => {
                                    setSortOrderForColumn("todo", "oldest");
                                    setActiveDropdown(null);
                                }}
                                type="button"
                                className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                Oldest first
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4 flex-1 overflow-visible ">
                {SortAndFilteredTasks.length === 0 && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-6">
                        No tasks found
                    </p>
                )}

                {SortAndFilteredTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
}
