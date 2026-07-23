import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import StatusBadge from "../ui/StatusBadge";

function InterviewTable({ interviews }) {
    const navigate = useNavigate();

    return (
        <div className="table-shell">
            <div className="border-b border-slate-200/80 px-6 py-5">
                <p className="section-label mb-1">Recent Activity</p>
                <h2 className="text-xl font-bold text-slate-900">Interview Sessions</h2>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[720px]">
                    <thead className="table-head">
                        <tr>
                            <th className="table-cell">Candidate</th>
                            <th className="table-cell">Status</th>
                            <th className="table-cell">Score</th>
                            <th className="table-cell">Started</th>
                            <th className="table-cell">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {interviews.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="table-cell py-12 text-center text-slate-500">
                                    No interviews recorded yet.
                                </td>
                            </tr>
                        ) : (
                            interviews.map((interview) => (
                                <tr
                                    key={interview.id}
                                    className="border-t border-slate-100 transition hover:bg-slate-50/60"
                                >
                                    <td className="table-cell font-medium text-slate-900">
                                        {interview.candidate_name}
                                    </td>
                                    <td className="table-cell">
                                        <StatusBadge status={interview.status} />
                                    </td>
                                    <td className="table-cell">
                                        <span className="font-semibold text-slate-900">
                                            {interview.average_score ?? "—"}
                                        </span>
                                        <span className="text-slate-400"> / 10</span>
                                    </td>
                                    <td className="table-cell text-slate-500">
                                        {new Date(interview.started_at).toLocaleString()}
                                    </td>
                                    <td className="table-cell">
                                        <button
                                            onClick={() =>
                                                navigate(`/admin/interview/${interview.id}`)
                                            }
                                            className="btn-primary px-4 py-2 text-xs"
                                        >
                                            <Eye size={14} />
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default InterviewTable;
