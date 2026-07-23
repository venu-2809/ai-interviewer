function ProgressBar({ current }) {
    const percentage = (current / 20) * 100;

    return (
        <div className="card mb-6 p-5">
            <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-700">
                    Question {current} / 20
                </span>
                <span className="font-bold text-brand-600">
                    {Math.round(percentage)}%
                </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-500 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}

export default ProgressBar;
