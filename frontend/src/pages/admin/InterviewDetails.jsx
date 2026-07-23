import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    User,
    Mail,
    Calendar,
    Clock,
    Star,
    AlertTriangle,
    MessageSquare,
} from "lucide-react";
import { getInterviewDetails } from "../../services/adminService";
import PageHeader from "../../components/ui/PageHeader";
import LoadingState from "../../components/ui/LoadingState";
import StatusBadge from "../../components/ui/StatusBadge";

function formatViolation(type) {
    return type
        .replaceAll("_", " ")
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getViolationStyle(type) {
    switch (type) {
        case "PHONE_DETECTED":
            return {
                icon: "📱",
                bg: "bg-red-50",
                border: "border-red-200",
                text: "text-red-700",
            };
        case "MULTIPLE_PERSONS":
            return {
                icon: "👥",
                bg: "bg-orange-50",
                border: "border-orange-200",
                text: "text-orange-700",
            };
        case "NO_PERSON":
            return {
                icon: "🚫",
                bg: "bg-yellow-50",
                border: "border-yellow-200",
                text: "text-yellow-700",
            };
        default:
            return {
                icon: "⚠",
                bg: "bg-slate-50",
                border: "border-slate-200",
                text: "text-slate-700",
            };
    }
}

function InfoItem({ icon: Icon, label, value }) {
    return (
        <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
            <div className="mb-2 flex items-center gap-2 text-slate-500">
                <Icon size={15} />
                <p className="text-xs font-semibold uppercase tracking-wider">{label}</p>
            </div>
            <p className="font-semibold text-slate-900">{value}</p>
        </div>
    );
}

function InterviewDetails() {
    const { id } = useParams();
    const [interview, setInterview] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadInterview() {
            try {
                const data = await getInterviewDetails(id);
                setInterview(data);
            } catch (error) {
                console.error("Failed to load interview:", error);
            } finally {
                setLoading(false);
            }
        }

        loadInterview();
    }, [id]);

    if (loading) return <LoadingState message="Loading interview details..." />;

    if (!interview) {
        return (
            <div className="card card-body text-center">
                <AlertTriangle className="mx-auto mb-4 text-amber-500" size={40} />
                <h2 className="text-xl font-bold text-slate-900">Interview not found</h2>
                <p className="mt-2 text-slate-500">
                    The requested interview session could not be loaded.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <PageHeader
                label="Performance Review"
                title="Interview Details"
                subtitle={`Reviewing session for ${interview.candidate_name}`}
            >
                <StatusBadge status={interview.status} />
            </PageHeader>

            <div className="card card-body">
                <h2 className="mb-6 text-lg font-bold text-slate-900">
                    Candidate Information
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <InfoItem icon={User} label="Name" value={interview.candidate_name} />
                    <InfoItem icon={Mail} label="Email" value={interview.candidate_email} />
                    <InfoItem
                        icon={Star}
                        label="Average Score"
                        value={`${interview.average_score} / 10`}
                    />
                    <InfoItem
                        icon={Calendar}
                        label="Started At"
                        value={new Date(interview.started_at).toLocaleString()}
                    />
                    <InfoItem
                        icon={Clock}
                        label="Completed At"
                        value={
                            interview.completed_at
                                ? new Date(interview.completed_at).toLocaleString()
                                : "Interview In Progress"
                        }
                    />
                </div>
            </div>

            <div className="card card-body">
                <h2 className="mb-6 text-lg font-bold text-slate-900">
                    Violation Summary
                </h2>
                {interview.violations.length === 0 ? (
                    <div className="alert-success flex items-center gap-2 font-semibold">
                        No violations detected during the interview.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {interview.violations.map((violation, index) => {
                            const style = getViolationStyle(violation.type);
                            return (
                                <div
                                    key={index}
                                    className={`rounded-xl border p-4 ${style.bg} ${style.border}`}
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <h3 className={`text-lg font-bold ${style.text}`}>
                                                {style.icon} {formatViolation(violation.type)}
                                            </h3>
                                            <p className="mt-2 text-sm text-slate-600">
                                                Confidence: {(violation.confidence * 100).toFixed(0)}%
                                            </p>
                                        </div>
                                        <div className="text-right text-sm text-slate-500">
                                            {new Date(violation.timestamp).toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <div>
                <div className="mb-5">
                    <p className="section-label mb-1">Evaluation</p>
                    <h2 className="text-2xl font-bold text-slate-900">
                        Questions &amp; Feedback
                    </h2>
                </div>

                <div className="space-y-6">
                    {interview.questions.map((question) => (
                        <div key={question.question_order} className="card card-body">
                            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                                <h3 className="text-lg font-bold text-slate-900">
                                    Question {question.question_order}
                                </h3>
                                <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700 ring-1 ring-brand-600/20 ring-inset">
                                    Score: {question.score ?? "N/A"}
                                </span>
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        Question
                                    </p>
                                    <p className="leading-relaxed text-slate-800">
                                        {question.question}
                                    </p>
                                </div>

                                <div>
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        Candidate Answer
                                    </p>
                                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 whitespace-pre-wrap text-slate-700">
                                        {question.answer || "No answer submitted."}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Time Taken
                                        </p>
                                        <p className="mt-1 font-semibold text-slate-900">
                                            {question.time_taken} seconds
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Timed Out
                                        </p>
                                        <p className={`mt-1 font-semibold ${question.timed_out ? "text-red-600" : "text-emerald-600"}`}>
                                            {question.timed_out ? "Yes" : "No"}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        <MessageSquare size={14} />
                                        AI Feedback
                                    </p>
                                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 whitespace-pre-wrap text-slate-700">
                                        {question.feedback || "No feedback available."}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default InterviewDetails;
