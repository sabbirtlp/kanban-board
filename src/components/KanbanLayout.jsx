import { Outlet } from "react-router-dom";
import { TaskProvider } from "../context/TaskProvider";
import { useAuth } from "../hooks/useAuth";
import Sidebar from "./Sidebar";

export default function KanbanLayout() {
    const { user } = useAuth();

    return (
        <TaskProvider key={user.email}>
            <div className="min-h-screen flex flex-col lg:flex-row">
                <Sidebar />
                <Outlet />
            </div>
        </TaskProvider>
    );
}
