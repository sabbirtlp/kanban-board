import { useContext } from "react"
import { TaskContext } from "../context/taskContext"
import { useTheme } from "../hooks/useTheme"

export default function Header() {

    const { openAddModal, searchTerm, setSearchTerm } = useContext(TaskContext)
    const { theme, toggleTheme } = useTheme()




    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value)

    }
    return (<>
        <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 transition-colors duration-200">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase">
                        Board Overview
                    </p>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Workspace
                    </h1>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end w-full md:w-auto">
                    <button
                        onClick={toggleTheme}
                        className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-lg transition-colors border border-gray-200 dark:border-gray-700 self-end sm:self-auto"
                        aria-label="Toggle Dark Mode"
                    >
                        {theme === 'dark' ? (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        )}
                    </button>
                    <div className="relative w-full sm:w-64">
                        <svg className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none"
                            stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"></path>
                        </svg>
                        <input
                            value={searchTerm}
                            onChange={handleSearchChange}
                            type="search"
                            id="card-search"
                            placeholder="Search tasks"
                            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 pl-11 pr-4 py-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                        />
                    </div>
                    <button
                        onClick={openAddModal}
                        className="px-4 py-2 bg-gray-900 dark:bg-blue-600 text-white rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-blue-700 transition-colors">
                        + Add Task
                    </button>
                </div>
            </div>
        </div>
    </>
    )
}
