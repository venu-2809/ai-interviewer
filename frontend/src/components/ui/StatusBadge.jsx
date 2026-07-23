const styles = {
    completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    running: "bg-amber-50 text-amber-700 ring-amber-600/20",
    in_progress: "bg-amber-50 text-amber-700 ring-amber-600/20",
    pending: "bg-blue-50 text-blue-700 ring-blue-600/20",
    default: "bg-slate-100 text-slate-700 ring-slate-600/10",
};

function StatusBadge({ status }) {
    const normalized = status?.toLowerCase().replaceAll(" ", "_") ?? "default";
    const style = styles[normalized] ?? styles.default;
    const label = status?.replaceAll("_", " ") ?? "Unknown";

    return (
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${style}`}>
            {label}
        </span>
    );
}

export default StatusBadge;
