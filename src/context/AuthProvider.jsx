import { useCallback, useMemo, useState } from "react";
import {
    getStoredUsers,
    hashPassword,
    saveUsers,
} from "../utils/authStorage";
import { AuthContext } from "./authContext";

const SESSION_KEY = "kanban_session_v1";

function readSession() {
    if (typeof window === "undefined") return null;
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed?.email && parsed?.name) return parsed;
    } catch {
        /* ignore */
    }
    return null;
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(readSession);

    const login = useCallback(async (email, password) => {
        const normalized = email.trim().toLowerCase();
        const users = getStoredUsers();
        const found = users.find((u) => u.email === normalized);
        if (!found) {
            return { ok: false, error: "No account found for this email." };
        }
        const hash = await hashPassword(password);
        if (hash !== found.passwordHash) {
            return { ok: false, error: "Incorrect password." };
        }
        const session = { email: found.email, name: found.name };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        setUser(session);
        return { ok: true };
    }, []);

    const register = useCallback(async (name, email, password) => {
        const normalized = email.trim().toLowerCase();
        const users = getStoredUsers();
        if (users.some((u) => u.email === normalized)) {
            return {
                ok: false,
                error: "An account with this email already exists.",
            };
        }
        const passwordHash = await hashPassword(password);
        const newUser = {
            name: name.trim(),
            email: normalized,
            passwordHash,
        };
        users.push(newUser);
        saveUsers(users);
        const session = { email: newUser.email, name: newUser.name };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        setUser(session);
        return { ok: true };
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem(SESSION_KEY);
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({
            user,
            login,
            register,
            logout,
        }),
        [user, login, register, logout]
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}
