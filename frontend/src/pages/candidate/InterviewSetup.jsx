import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Camera,
    Mic,
    Wifi,
    ArrowRight,
    Shield,
    Loader2,
} from "lucide-react";
import interviewService from "../../services/interviewService";
import { loadObjectDetectionModel } from "../../services/ai/objectDetectionService";
import PageHeader from "../../components/ui/PageHeader";
import LoadingState from "../../components/ui/LoadingState";

const requirements = [
    { icon: Camera, label: "Webcam Required", description: "Used for AI proctoring during the interview." },
    { icon: Mic, label: "Microphone Required", description: "Enable voice recording for spoken answers." },
    { icon: Wifi, label: "Stable Internet Connection", description: "Ensure uninterrupted session connectivity." },
];

function InterviewSetup() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [preparing, setPreparing] = useState(false);
    const [hasPendingInterview, setHasPendingInterview] = useState(false);

    useEffect(() => {
        checkInterview();
    }, []);

    async function checkInterview() {
        try {
            const interview = await interviewService.getCurrentInterview();
            setHasPendingInterview(!!interview?.interview_id);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function prepareInterview() {
        try {
            setPreparing(true);
            await loadObjectDetectionModel();
            navigate("/candidate/interview/session");
        } catch (error) {
            console.error(error);
            alert("Unable to prepare interview.");
        } finally {
            setPreparing(false);
        }
    }

    if (loading) return <LoadingState message="Checking interview status..." />;

    return (
        <div>
            <PageHeader
                label="Interview Setup"
                title="AI Interview"
                subtitle="Before starting your interview, the AI proctoring model must be loaded."
            />

            <div className="mx-auto max-w-3xl">
                <div className="card card-body">
                    <div className="mb-8 flex items-start gap-4 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
                            <Shield size={20} />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-900">Secure Proctored Session</p>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                                Your interview runs in a monitored environment with AI-powered
                                violation detection to ensure a fair assessment.
                            </p>
                        </div>
                    </div>

                    <p className="section-label mb-4">Requirements</p>
                    <div className="space-y-3">
                        {requirements.map(({ icon: Icon, label, description }) => (
                            <div
                                key={label}
                                className="flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
                            >
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                    <Icon size={18} />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900">{label}</p>
                                    <p className="mt-0.5 text-sm text-slate-500">{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        disabled={preparing}
                        onClick={prepareInterview}
                        className="btn-primary mt-8"
                    >
                        {preparing ? (
                            <>
                                <Loader2 size={16} className="animate-spin" />
                                Preparing Interview...
                            </>
                        ) : (
                            <>
                                {hasPendingInterview ? "Resume Interview" : "Start Interview"}
                                <ArrowRight size={16} />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default InterviewSetup;
