import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    PlayCircle,
    CheckCircle2,
    Sparkles,
    ArrowRight,
    Star,
    HelpCircle,
    ShieldAlert,
} from "lucide-react";
import interviewService from "../../services/interviewService";
import PageHeader from "../../components/ui/PageHeader";
import LoadingState from "../../components/ui/LoadingState";

function MetricCard({ icon: Icon, label, value, accent }) {
    return (
        <div className={`rounded-2xl border p-5 ${accent}`}>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/70">
                <Icon size={18} />
            </div>
            <p className="text-sm font-medium text-slate-600">{label}</p>
            <h3 className="mt-1 text-3xl font-bold text-slate-900">{value}</h3>
        </div>
    );
}

function Dashboard() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [currentInterview, setCurrentInterview] = useState(null);
    const [result, setResult] = useState(null);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {
        try {
            const interview = await interviewService.getCurrentInterview();

            if (interview) {
                setCurrentInterview(interview);
            } else {
                const latestResult = await interviewService.getInterviewResult();
                if (latestResult) {
                    setResult(latestResult);
                }
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <LoadingState message="Loading dashboard..." />;

    return (
        <div>
            <PageHeader
                label="Candidate Portal"
                title="Dashboard"
                subtitle="Welcome back! Ready for your interview journey."
            />

            <div className="card card-body">
                {currentInterview ? (
                    <>
                        <div className="mb-6 flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                                <PlayCircle size={24} />
                            </div>
                            <div>
                                <p className="section-label mb-1">In Progress</p>
                                <h2 className="text-2xl font-bold text-slate-900">
                                    Interview In Progress
                                </h2>
                                <p className="mt-2 text-slate-500">
                                    Continue your interview from where you left off.
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate("/candidate/interview")}
                            className="btn-primary"
                        >
                            Resume Interview
                            <ArrowRight size={16} />
                        </button>
                    </>
                ) : result ? (
                    <>
                        <div className="mb-8 flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                                <CheckCircle2 size={24} />
                            </div>
                            <div>
                                <p className="section-label mb-1">Completed</p>
                                <h2 className="text-2xl font-bold text-slate-900">
                                    Interview Completed
                                </h2>
                                <p className="mt-2 text-slate-500">
                                    Your interview has been successfully evaluated.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                            <MetricCard
                                icon={Star}
                                label="Overall Score"
                                value={`${result.average_score}/10`}
                                accent="border-blue-100 bg-blue-50/70"
                            />
                            <MetricCard
                                icon={HelpCircle}
                                label="Questions"
                                value={`${result.questions_answered}/${result.total_questions}`}
                                accent="border-emerald-100 bg-emerald-50/70"
                            />
                            <MetricCard
                                icon={ShieldAlert}
                                label="Violations"
                                value={result.violation_count}
                                accent="border-red-100 bg-red-50/70"
                            />
                        </div>

                        <button
                            onClick={() => navigate("/candidate/results")}
                            className="btn-primary mt-8"
                        >
                            View Results
                            <ArrowRight size={16} />
                        </button>
                    </>
                ) : (
                    <>
                        <div className="mb-6 flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                                <Sparkles size={24} />
                            </div>
                            <div>
                                <p className="section-label mb-1">Ready to Start</p>
                                <h2 className="text-2xl font-bold text-slate-900">
                                    Begin Your Interview
                                </h2>
                                <p className="mt-2 text-slate-500">
                                    You haven&apos;t started your interview yet. Upload your resume and begin when ready.
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate("/candidate/interview")}
                            className="btn-primary"
                        >
                            Start Interview
                            <ArrowRight size={16} />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
