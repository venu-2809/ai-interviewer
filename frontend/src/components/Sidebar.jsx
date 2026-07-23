import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    FileUp,
    Mic,
    BarChart3,
    BrainCircuit,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function SidebarLink({ to, icon: Icon, children }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
            }
        >
            <Icon size={18} className="shrink-0" />
            {children}
        </NavLink>
    );
}

function Sidebar() {
    const { user } = useAuth();
    const isAdmin = user?.role === "admin";

    return (
        <aside className="hidden min-h-[calc(100vh-65px)] w-64 shrink-0 bg-sidebar lg:block">
            <div className="border-b border-white/5 p-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                        <BrainCircuit size={20} />
                    </div>
                    <div>
                        {/* <p className="text-[10px] font-bold uppercase tracking-widest text-blue-300">
                            SHNOOR
                        </p> */}
                        <p className="text-sm font-semibold text-white">
                            {isAdmin ? "Admin Portal" : "Candidate Portal"}
                        </p>
                    </div>
                </div>
            </div>

            <nav className="flex flex-col gap-1 p-4">
                {!isAdmin && (
                    <>
                        <SidebarLink to="/candidate/dashboard" icon={LayoutDashboard}>
                            Dashboard
                        </SidebarLink>
                        <SidebarLink to="/candidate/upload-resume" icon={FileUp}>
                            Upload Resume
                        </SidebarLink>
                        <SidebarLink to="/candidate/interview" icon={Mic}>
                            Interview
                        </SidebarLink>
                        <SidebarLink to="/candidate/results" icon={BarChart3}>
                            Results
                        </SidebarLink>
                    </>
                )}
                {isAdmin && (
                    <SidebarLink to="/admin/dashboard" icon={LayoutDashboard}>
                        Dashboard
                    </SidebarLink>
                )}
            </nav>
        </aside>
    );
}

export default Sidebar;
