import Navbar from "../Navbar";
import { useAuth } from "../../context/AuthContext";

function DashboardHeader() {
    const { user } = useAuth();
    return (
        <>
            <Navbar />
            <div className="px-10 py-8">
                <h1 className="text-4xl font-bold">
                    Welcome,
                    <span className="text-blue-600 ml-2">
                        {user?.username}
                    </span>
                    👋
                </h1>
            </div>
        </>
    );
}
export default DashboardHeader;