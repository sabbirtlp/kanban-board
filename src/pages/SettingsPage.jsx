import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import ThemeToggleButton from "../components/ThemeToggleButton";

const PREFS_KEY = "kanban_user_prefs_v1";

function loadPrefs() {
    try {
        const raw = localStorage.getItem(PREFS_KEY);
        if (!raw) return { workspaceName: "" };
        const p = JSON.parse(raw);
        return {
            workspaceName:
                typeof p.workspaceName === "string" ? p.workspaceName : "",
        };
    } catch {
        return { workspaceName: "" };
    }
}

function savePrefs(prefs) {
    try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
        /* ignore */
    }
}

export default function SettingsPage() {
    const { user } = useAuth();
    const [workspaceName, setWorkspaceName] = useState(
        () => loadPrefs().workspaceName
    );
    const [saved, setSaved] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        savePrefs({ workspaceName: workspaceName.trim() });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <main className="flex-1 flex flex-col min-h-0 min-w-0 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 transition-colors duration-200">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase">
                            Preferences
                        </p>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Account and workspace options
                        </p>
                    </div>
                    <ThemeToggleButton className="mt-1" />
                </div>
            </div>

            <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
                <div className="max-w-xl mx-auto space-y-8">
                    <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 sm:p-8 transition-colors">
                        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
                            Account
                        </h2>
                        <dl className="space-y-3 text-sm">
                            <div>
                                <dt className="text-gray-500 dark:text-gray-400">Name</dt>
                                <dd className="font-medium text-gray-900 dark:text-white mt-0.5">
                                    {user?.name || "—"}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-gray-500 dark:text-gray-400">Email</dt>
                                <dd className="font-medium text-gray-900 dark:text-white mt-0.5 break-all">
                                    {user?.email || "—"}
                                </dd>
                            </div>
                        </dl>
                    </section>

                    <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 sm:p-8 transition-colors">
                        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                            Workspace
                        </h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                            Shown in the header area when you use a custom title
                            (stored on this device).
                        </p>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="workspace-name"
                                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                                >
                                    Workspace display name
                                </label>
                                <input
                                    id="workspace-name"
                                    type="text"
                                    value={workspaceName}
                                    onChange={(e) =>
                                        setWorkspaceName(e.target.value)
                                    }
                                    placeholder="e.g. Product team"
                                    className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder-gray-500 focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                                />
                            </div>
                            <div className="flex items-center gap-3">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-gray-900 dark:bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 dark:hover:bg-blue-700 transition-colors"
                                >
                                    Save
                                </button>
                                {saved && (
                                    <span className="text-sm text-green-600">
                                        Saved
                                    </span>
                                )}
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}
