import { useContext, useMemo } from "react";
import { TaskContext } from "../context/taskContext";

function StatCard({ label, value, accent }) {
    return (
        <div
            className={`rounded-2xl border border-gray-200 bg-white p-5 shadow-sm ${accent}`}
        >
            <p className="text-sm font-medium text-gray-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 tabular-nums">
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
        <main className="flex-1 flex flex-col min-h-0 min-w-0 bg-gray-50">
            <div className="bg-white border-b border-gray-200 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
                <p className="text-xs font-semibold text-blue-600 uppercase">
                    Overview
                </p>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-500 mt-1">
                    Snapshot of your workspace tasks
                </p>
            </div>

            <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                        <StatCard label="All tasks" value={stats.total} />
                        <StatCard
                            label="To-do"
                            value={stats.todo}
                            accent="ring-1 ring-blue-100"
                        />
                        <StatCard
                            label="In progress"
                            value={stats.inprogress}
                            accent="ring-1 ring-amber-100"
                        />
                        <StatCard
                            label="Done"
                            value={stats.done}
                            accent="ring-1 ring-green-100"
                        />
                    </div>

                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                        <div className="px-4 py-3 sm:px-6 border-b border-gray-100">
                            <h2 className="text-sm font-semibold text-gray-900">
                                Upcoming due dates
                            </h2>
                            <p className="text-xs text-gray-500">
                                Next tasks sorted by date
                            </p>
                        </div>
                        <ul className="divide-y divide-gray-100">
                            {upcoming.length === 0 && (
                                <li className="px-4 py-8 sm:px-6 text-center text-sm text-gray-500">
                                    No dated tasks yet. Add dates on your cards.
                                </li>
                            )}
                            {upcoming.map((t) => (
                                <li
                                    key={t.id}
                                    className="px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-2 hover:bg-gray-50"
                                >
                                    <span className="font-medium text-gray-900 text-sm">
                                        {t.title}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        {t.date}
                                    </span>
                                    <span
                                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                            t.status === "done"
                                                ? "bg-green-50 text-green-800"
                                                : t.status === "inprogress"
                                                  ? "bg-amber-50 text-amber-900"
                                                  : "bg-blue-50 text-blue-800"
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
