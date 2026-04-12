import { useContext, useMemo, useState } from "react";
import AddTaskModal from "../components/AddTaskModal";
import { TaskContext } from "../context/taskContext";
import ThemeToggleButton from "../components/ThemeToggleButton";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function pad2(n) {
    return String(n).padStart(2, "0");
}

function toISODate(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/** Month grid: leading/trailing days from adjacent months, full weeks only. */
function buildMonthGrid(year, month0) {
    const first = new Date(year, month0, 1);
    const last = new Date(year, month0 + 1, 0);
    const startPad = first.getDay();
    const daysInMonth = last.getDate();
    const cells = [];

    const prevMonthLast = new Date(year, month0, 0).getDate();
    for (let i = 0; i < startPad; i++) {
        const day = prevMonthLast - startPad + i + 1;
        cells.push({
            date: new Date(year, month0 - 1, day),
            inCurrentMonth: false,
        });
    }
    for (let d = 1; d <= daysInMonth; d++) {
        cells.push({
            date: new Date(year, month0, d),
            inCurrentMonth: true,
        });
    }
    let nextDay = 1;
    const targetLength = Math.ceil(cells.length / 7) * 7;
    while (cells.length < targetLength) {
        cells.push({
            date: new Date(year, month0 + 1, nextDay),
            inCurrentMonth: false,
        });
        nextDay++;
    }
    return cells;
}

function monthLabel(year, month0) {
    return new Date(year, month0, 1).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
    });
}

export default function CalendarPage() {
    const { state, showModal, closeModal, editingTask, openAddModal } =
        useContext(TaskContext);

    const today = useMemo(() => new Date(), []);
    const [view, setView] = useState(() => ({
        y: today.getFullYear(),
        m: today.getMonth(),
    }));

    const tasksByDate = useMemo(() => {
        const m = {};
        for (const t of state.tasks) {
            const d = t.date;
            if (!d || typeof d !== "string") continue;
            if (!m[d]) m[d] = [];
            m[d].push(t);
        }
        return m;
    }, [state.tasks]);

    const grid = useMemo(
        () => buildMonthGrid(view.y, view.m),
        [view.y, view.m]
    );

    const goPrev = () => {
        setView((v) => {
            const nm = v.m - 1;
            if (nm < 0) return { y: v.y - 1, m: 11 };
            return { y: v.y, m: nm };
        });
    };

    const goNext = () => {
        setView((v) => {
            const nm = v.m + 1;
            if (nm > 11) return { y: v.y + 1, m: 0 };
            return { y: v.y, m: nm };
        });
    };

    const goToday = () => {
        const n = new Date();
        setView({ y: n.getFullYear(), m: n.getMonth() });
    };

    const todayISO = toISODate(today);

    return (
        <main className="flex-1 flex flex-col min-h-0 min-w-0 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 transition-colors duration-200">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase">
                            Schedule
                        </p>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Calendar
                        </h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Tasks by due date from your board
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <ThemeToggleButton />
                        <button
                            type="button"
                            onClick={goToday}
                            className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            Today
                        </button>
                        <button
                            type="button"
                            onClick={openAddModal}
                            className="rounded-lg bg-gray-900 dark:bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:hover:bg-blue-700 transition-colors"
                        >
                            + Add task
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
                <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm overflow-hidden transition-colors">
                    <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 dark:border-gray-700 sm:px-6">
                        <button
                            type="button"
                            onClick={goPrev}
                            className="rounded-lg p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            aria-label="Previous month"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {monthLabel(view.y, view.m)}
                        </h2>
                        <button
                            type="button"
                            onClick={goNext}
                            className="rounded-lg p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            aria-label="Next month"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>

                    <div className="grid grid-cols-7 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide py-2">
                        {WEEKDAYS.map((d) => (
                            <div key={d} className="py-2">
                                {d}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-px bg-gray-100 dark:bg-gray-700">
                        {grid.map(({ date, inCurrentMonth }, idx) => {
                            const iso = toISODate(date);
                            const isToday = iso === todayISO;
                            const dayTasks = tasksByDate[iso] || [];
                            return (
                                <div
                                    key={`${idx}-${iso}`}
                                    className={`min-h-[100px] sm:min-h-[120px] bg-white dark:bg-gray-800 p-1.5 sm:p-2 transition-colors ${
                                        !inCurrentMonth
                                            ? "bg-gray-50/80 dark:bg-gray-900/50 text-gray-400 dark:text-gray-600"
                                            : ""
                                    } ${isToday ? "ring-2 ring-blue-500 dark:ring-blue-400 ring-inset" : ""}`}
                                >
                                    <div
                                        className={`text-xs font-medium mb-1 ${
                                            isToday
                                                ? "text-blue-600 dark:text-blue-400"
                                                : inCurrentMonth
                                                  ? "text-gray-900 dark:text-gray-200"
                                                  : "text-gray-400 dark:text-gray-600"
                                        }`}
                                    >
                                        {date.getDate()}
                                    </div>
                                    <ul className="space-y-1 overflow-hidden">
                                        {dayTasks.slice(0, 4).map((t) => (
                                            <li
                                                key={t.id}
                                                className={`truncate rounded px-1.5 py-0.5 text-[10px] sm:text-xs font-medium ${
                                                    t.status === "done"
                                                        ? "bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-400"
                                                        : t.status === "inprogress"
                                                          ? "bg-amber-50 dark:bg-amber-900/30 text-amber-900 dark:text-amber-400"
                                                          : "bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-400"
                                                }`}
                                                title={`${t.title} (${t.status})`}
                                            >
                                                {t.title}
                                            </li>
                                        ))}
                                        {dayTasks.length > 4 && (
                                            <li className="text-[10px] text-gray-500 dark:text-gray-400 pl-1">
                                                +{dayTasks.length - 4} more
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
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
