import { LogOut, BrainCircuit } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
            <div className="flex items-center justify-between px-6 py-4 lg:px-8">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">
                        <BrainCircuit size={18} />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-brand-600">
                            AI Interview
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-semibold text-slate-900">
                            {user?.username}
                        </p>
                        <p className="text-xs capitalize text-slate-500">
                            {user?.role}
                        </p>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                        {user?.username?.charAt(0)?.toUpperCase()}
                    </div>
                    <button onClick={handleLogout} className="btn-danger">
                        <LogOut size={16} />
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
