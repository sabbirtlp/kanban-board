import { useContext, useMemo } from "react";
import { TaskContext } from "../context/taskContext";
import ThemeToggleButton from "../components/ThemeToggleButton";

function StatCard({ label, value, accent }) {
    return (
        <div
            className={`rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm transition-colors ${accent}`}
        >
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white tabular-nums">
                {value}
            </p>
        </div>
    );
}

export default function DashboardPage() {
    const { state } = useContext(TaskContext);

    const stats = useMemo(() => {
        const tasks = state.tasks;
        const todo = tasks.filter((t) => t.status === "todo").length;
        const inprogress = tasks.filter((t) => t.status === "inprogress").length;
        const done = tasks.filter((t) => t.status === "done").length;
        return {
            total: tasks.length,
            todo,
            inprogress,
            done,
        };
    }, [state.tasks]);

    const upcoming = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return [...state.tasks]
            .filter((t) => t.date)
            .sort((a, b) => String(a.date).localeCompare(String(b.date)))
            .slice(0, 6);
    }, [state.tasks]);

    return (
        <main className="flex-1 flex flex-col min-h-0 min-w-0 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 transition-colors duration-200">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase">
                            Overview
                        </p>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Snapshot of your workspace tasks
                        </p>
                    </div>
                    <ThemeToggleButton className="mt-1" />
                </div>
            </div>

            <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                        <StatCard label="All tasks" value={stats.total} />
                        <StatCard
                            label="To-do"
                            value={stats.todo}
                            accent="ring-1 ring-blue-100 dark:ring-blue-900"
                        />
                        <StatCard
                            label="In progress"
                            value={stats.inprogress}
                            accent="ring-1 ring-amber-100 dark:ring-amber-900"
                        />
                        <StatCard
                            label="Done"
                            value={stats.done}
                            accent="ring-1 ring-green-100 dark:ring-green-900"
                        />
                    </div>

                    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm overflow-hidden transition-colors">
                        <div className="px-4 py-3 sm:px-6 border-b border-gray-100 dark:border-gray-700">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                                Upcoming due dates
                            </h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Next tasks sorted by date
                            </p>
                        </div>
                        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                            {upcoming.length === 0 && (
                                <li className="px-4 py-8 sm:px-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                    No dated tasks yet. Add dates on your cards.
                                </li>
                            )}
                            {upcoming.map((t) => (
                                <li
                                    key={t.id}
                                    className="px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                >
                                    <span className="font-medium text-gray-900 dark:text-white text-sm">
                                        {t.title}
                                    </span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400">
                                        {t.date}
                                    </span>
                                    <span
                                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                            t.status === "done"
                                                ? "bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-400"
                                                : t.status === "inprogress"
                                                  ? "bg-amber-50 dark:bg-amber-900/30 text-amber-900 dark:text-amber-400"
                                                  : "bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400"
                                        }`}
                                    >
                                        {t.status === "inprogress"
                                            ? "In progress"
                                            : t.status === "done"
                                              ? "Done"
                                              : "To-do"}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    );
}
