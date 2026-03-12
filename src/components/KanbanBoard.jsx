import DoneColumn from "./DoneColumn";
import InProgressColumn from "./InProgressColumn";
import TodoColumn from "./TodoColumn";
import { TaskContext } from "../context/TaskContext";
import { useContext } from "react";

export default function KanbanBoard() {

    const { state } = useContext(TaskContext);
    const tasksData = state.tasks

    return (
        <div className="flex-1 p-4 sm:p-6 lg:p-8 min-h-0">
            <div className="flex flex-col gap-6 xl:flex-row h-full">

                <TodoColumn
                    tasks={tasksData.filter(task => task.status === "todo")}
                />

                <InProgressColumn
                    tasks={tasksData.filter(task => task.status === "inprogress")}
                />

                <DoneColumn
                    tasks={tasksData.filter(task => task.status === "done")}
                />

            </div>
        </div>
    )
}