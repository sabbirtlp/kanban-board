import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import ThemeToggleButton from "../components/ThemeToggleButton";

const MIN_PASSWORD = 6;

export default function RegisterPage() {
    const { user, register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    if (user) {
        return <Navigate to="/" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (password.length < MIN_PASSWORD) {
            setError(`Password must be at least ${MIN_PASSWORD} characters.`);
            return;
        }
        if (password !== confirm) {
            setError("Passwords do not match.");
            return;
        }

        setSubmitting(true);
        const result = await register(name, email, password);
        setSubmitting(false);

        if (result.ok) {
            navigate("/", { replace: true });
        } else {
            setError(result.error || "Could not create account.");
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 transition-colors duration-200">
            <div className="absolute top-4 right-4">
                <ThemeToggleButton />
            </div>
            <div className="w-full max-w-md">
                <div className="flex items-center justify-center gap-2 mb-10">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xl">K</span>
                    </div>
                    <span className="font-bold text-2xl text-gray-900 dark:text-white">Kanban</span>
                </div>

                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-8 transition-colors">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                        Create account
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                        Sign up to save your board on this device.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div
                                className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-800"
                                role="alert"
                            >
                                {error}
                            </div>
                        )}

                        <div>
                            <label
                                htmlFor="register-name"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Name
                            </label>
                            <input
                                id="register-name"
                                type="text"
                                autoComplete="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder-gray-500 focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                                placeholder="Your name"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="register-email"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Email
                            </label>
                            <input
                                id="register-email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder-gray-500 focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="register-password"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Password
                            </label>
                            <input
                                id="register-password"
                                type="password"
                                autoComplete="new-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={MIN_PASSWORD}
                                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder-gray-500 focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                                placeholder={`At least ${MIN_PASSWORD} characters`}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="register-confirm"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Confirm password
                            </label>
                            <input
                                id="register-confirm"
                                type="password"
                                autoComplete="new-password"
                                value={confirm}
                                onChange={(e) => setConfirm(e.target.value)}
                                required
                                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder-gray-500 focus:border-gray-900 dark:focus:border-blue-500 focus:outline-none transition-colors"
                                placeholder="Repeat password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full rounded-xl bg-gray-900 dark:bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-800 dark:hover:bg-blue-700 disabled:opacity-60 transition-colors"
                        >
                            {submitting ? "Creating account…" : "Create account"}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
