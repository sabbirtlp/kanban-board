import { useContext } from "react";
import { TaskContext } from "../context/taskContext";
import TaskCard from "./TaskCard";
import { filterAndSortTasks } from "../utils/filterAndSortTasks";
import { KNOWN_TAGS } from "../data/tagColors";

export default function InProgressColumn({ tasks }) {
    const {
        searchTerm,
        filterTagByColumn,
        setFilterTagForColumn,
        sortOrderByColumn,
        setSortOrderForColumn,
        activeDropdown,
        setActiveDropdown,
    } = useContext(TaskContext);

    const filterTag = filterTagByColumn.inprogress;
    const sortOrder = sortOrderByColumn.inprogress;

    const visibleTasks = filterAndSortTasks(
        tasks,
        searchTerm,
        filterTag,
        sortOrder
    );

    return (
        <div className="flex-1 flex flex-col min-w-0 w-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-3">
                    <h2 className="text-lg font-semibold text-gray-900">
                        In Progress
                    </h2>
                    <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                        {visibleTasks.length}
                    </span>
                </div>
                <div className="ml-auto flex items-center gap-2">
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setActiveDropdown(
                                    activeDropdown === "inprogress-filter"
                                        ? null
                                        : "inprogress-filter"
                                )
                            }
                            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none"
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
                            className={`absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 z-40 ${
                                activeDropdown === "inprogress-filter"
                                    ? "block"
                                    : "hidden"
                            }`}
                        >
                            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                Filter by tag
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setFilterTagForColumn("inprogress", "all");
                                    setActiveDropdown(null);
                                }}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                            >
                                All
                            </button>
                            {KNOWN_TAGS.map((tag) => (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => {
                                        setFilterTagForColumn("inprogress", tag);
                                        setActiveDropdown(null);
                                    }}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-50"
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
                                    activeDropdown === "inprogress-sort"
                                        ? null
                                        : "inprogress-sort"
                                )
                            }
                            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none"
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
                            className={`absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 z-40 ${
                                activeDropdown === "inprogress-sort"
                                    ? "block"
                                    : "hidden"
                            }`}
                        >
                            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                Sort by date
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSortOrderForColumn("inprogress", "newest");
                                    setActiveDropdown(null);
                                }}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                            >
                                Newest first
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setSortOrderForColumn("inprogress", "oldest");
                                    setActiveDropdown(null);
                                }}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                            >
                                Oldest first
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="space-y-4 flex-1 overflow-visible lg:overflow-y-auto">
                {visibleTasks.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-6">
                        No tasks found
                    </p>
                )}

                {visibleTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
}
