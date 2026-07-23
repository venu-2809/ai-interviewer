import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Star,
    HelpCircle,
    ShieldAlert,
    CheckCircle2,
    ArrowLeft,
} from "lucide-react";
import interviewService from "../../services/interviewService";
import PageHeader from "../../components/ui/PageHeader";
import LoadingState from "../../components/ui/LoadingState";
import StatusBadge from "../../components/ui/StatusBadge";

function MetricCard({ icon: Icon, label, value, accent }) {
    return (
        <div className={`rounded-2xl border p-5 ${accent}`}>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/70">
                <Icon size={18} />
            </div>
            <p className="text-sm font-medium text-slate-600">{label}</p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900">{value}</h2>
        </div>
    );
}

function Results() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [result, setResult] = useState(null);

    useEffect(() => {
        loadResult();
    }, []);

    async function loadResult() {
        try {
            const response = await interviewService.getInterviewResult();
            setResult(response);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <LoadingState message="Loading results..." />;

    if (!result) {
        return (
            <div className="flex flex-col items-center py-16 text-center">
                <div className="card card-body max-w-md">
                    <h2 className="text-2xl font-bold text-slate-900">
                        No Results Available
                    </h2>
                    <p className="mt-2 text-slate-500">
                        Complete an interview to view your performance report.
                    </p>
                    <button
                        className="btn-primary mt-6"
                        onClick={() => navigate("/candidate/dashboard")}
                    >
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div>
            <PageHeader
                label="Performance Report"
                title="Interview Results"
                subtitle="Congratulations! Your interview has been completed."
            >
                <StatusBadge status={result.status} />
            </PageHeader>

            <div className="card card-body">
                <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <MetricCard
                        icon={Star}
                        label="Overall Score"
                        value={`${result.average_score}/10`}
                        accent="border-blue-100 bg-blue-50/70"
                    />
                    <MetricCard
                        icon={HelpCircle}
                        label="Questions Answered"
                        value={`${result.questions_answered}/${result.total_questions}`}
                        accent="border-emerald-100 bg-emerald-50/70"
                    />
                    <MetricCard
                        icon={ShieldAlert}
                        label="Violations"
                        value={result.violation_count}
                        accent="border-red-100 bg-red-50/70"
                    />
                    <MetricCard
                        icon={CheckCircle2}
                        label="Status"
                        value={result.status}
                        accent="border-amber-100 bg-amber-50/70"
                    />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                    <p className="section-label mb-2">Feedback</p>
                    <h3 className="text-xl font-bold text-slate-900">
                        Overall Feedback
                    </h3>
                    <p className="mt-4 leading-relaxed whitespace-pre-line text-slate-700">
                        {result.overall_feedback}
                    </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                    <div>
                        <p className="text-sm text-slate-500">Completed On</p>
                        <p className="mt-1 font-semibold text-slate-900">
                            {result.completed_at
                                ? new Date(result.completed_at).toLocaleString()
                                : "-"}
                        </p>
                    </div>
                    <button
                        onClick={() => navigate("/candidate/dashboard")}
                        className="btn-secondary"
                    >
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Results;
