import MainContent from "./MainContent";
import Sidebar from "./Sidebar";

export default function Homepage() {
    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            <Sidebar></Sidebar>
            <MainContent></MainContent>
        </div>
    )
}
