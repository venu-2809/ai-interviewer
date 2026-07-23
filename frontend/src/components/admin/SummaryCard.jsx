import {
    Users,
    ClipboardList,
    CheckCircle2,
    PlayCircle,
    Star,
} from "lucide-react";

const iconMap = {
    Candidates: Users,
    Interviews: ClipboardList,
    Completed: CheckCircle2,
    Running: PlayCircle,
    "Average Score": Star,
};

const accentMap = {
    Candidates: "text-blue-600 bg-blue-50",
    Interviews: "text-indigo-600 bg-indigo-50",
    Completed: "text-emerald-600 bg-emerald-50",
    Running: "text-amber-600 bg-amber-50",
    "Average Score": "text-violet-600 bg-violet-50",
};

function SummaryCard({ title, value }) {
    const Icon = iconMap[title] ?? ClipboardList;
    const accent = accentMap[title] ?? "text-slate-600 bg-slate-50";

    return (
        <div className="stat-card">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">{title}</p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                        {value ?? "—"}
                    </h2>
                </div>
                <div className={`rounded-xl p-3 ${accent}`}>
                    <Icon size={20} />
                </div>
            </div>
        </div>
    );
}

export default SummaryCard;
