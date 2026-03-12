import Homepage from "./components/Homepage";
import { TaskProvider } from "./context/TaskContext";


export default function App() {
  return (
    <div>
      <TaskProvider>
        <Homepage></Homepage>
      </TaskProvider>
    </div>
  )
}
