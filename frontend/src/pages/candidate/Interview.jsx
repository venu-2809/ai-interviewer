import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, Send } from "lucide-react";
import interviewService from "../../services/interviewService";
import QuestionCard from "../../components/interview/QuestionCard";
import ProgressBar from "../../components/interview/ProgressBar";
import AnswerBox from "../../components/interview/AnswerBox";
import Timer from "../../components/interview/Timer";
import violationService from "../../services/violationService";
import VoiceRecorder from "../../components/interview/VoiceRecorder";
import WebcamPreview from "../../components/interview/WebcamPreview";
import PageHeader from "../../components/ui/PageHeader";
import LoadingState from "../../components/ui/LoadingState";

function Interview() {
    const initialized = useRef(false);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState("");
    const [interviewId, setInterviewId] = useState(null);
    const [startTime, setStartTime] = useState(Date.now());
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [mode, setMode] = useState("typing");
    const [remainingTime, setRemainingTime] = useState(0);
    const [timeExpired, setTimeExpired] = useState(false);
    const [allowEditing, setAllowEditing] = useState(true);
    const [autoStopRecording, setAutoStopRecording] = useState(false);
    const [violations, setViolations] = useState([]);

    useEffect(() => {
        if (initialized.current) return;
        initialized.current = true;
        loadInterview();
    }, []);

    async function loadInterview() {
        try {
            setLoading(true);
            const current = await interviewService.getCurrentInterview();

            if (current?.interview_id) {
                setInterviewId(current.interview_id);
                setQuestion(current.current_question);
                setTimeExpired(false);
                setAnswer("");
                setMode("typing");
                setAllowEditing(true);
                setAutoStopRecording(false);
                setRemainingTime(current.current_question.time_limit_seconds);
            } else {
                const data = await interviewService.startInterview();
                setInterviewId(data.interview.id);
                setQuestion(data.first_question);
                setTimeExpired(false);
                setAnswer("");
                setMode("typing");
                setAllowEditing(true);
                setAutoStopRecording(false);
                setRemainingTime(data.first_question.time_limit_seconds);
            }

            setStartTime(Date.now());
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail ?? "Unable to load interview.");
        } finally {
            setLoading(false);
        }
    }

    function handleRecordingStart() {
        setMode("recording");
    }

    function handleRecordingStop() {
        setMode("processing");
    }

    async function handleViolation(newViolations) {
        const violationsWithTimestamp = newViolations.map((v) => ({
            ...v,
            timestamp: new Date().toISOString(),
        }));

        setViolations((previous) => [...previous, ...violationsWithTimestamp]);

        if (!interviewId) return;

        for (const violation of newViolations) {
            try {
                await violationService.createViolation({
                    interview_id: interviewId,
                    type: violation.type,
                    confidence: violation.confidence,
                });
            } catch (error) {
                console.error("Failed to save violation", error);
            }
        }
    }

    function handleTranscriptReady(transcript) {
        setAutoStopRecording(false);
        setAnswer(transcript);

        if (timeExpired) {
            setAllowEditing(false);
            setMode("submitting");
            submitCurrentAnswer(true, transcript);
            return;
        }

        setAllowEditing(true);
        setMode("review");
    }

    async function submitCurrentAnswer(timedOut = false, submittedAnswer = answer) {
        if (submitting) return;
        if (!question) return;

        if (!timedOut && !submittedAnswer.trim()) {
            alert("Please answer the question.");
            return;
        }

        setSubmitting(true);

        const timeTaken = timedOut
            ? question.time_limit_seconds
            : Math.floor((Date.now() - startTime) / 1000);

        try {
            const result = await interviewService.submitAnswer({
                interview_id: interviewId,
                question_id: question.id,
                candidate_answer: submittedAnswer,
                time_taken: timeTaken,
                timed_out: timedOut,
            });

            if (result.is_finished) {
                navigate("/candidate/results");
                return;
            }

            setQuestion(result.next_question);
            setTimeExpired(false);
            setAnswer("");
            setMode("typing");
            setAllowEditing(true);
            setAutoStopRecording(false);
            setRemainingTime(result.next_question.time_limit_seconds);
            setStartTime(Date.now());
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.detail ?? "Failed to submit answer.");
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) return <LoadingState message="Loading interview session..." />;

    return (
        <div>
            <PageHeader
                label="Live Session"
                title="Interview"
                subtitle="Answer each question within the allotted time. Proctoring is active."
            />

            {error && <div className="alert-error mb-6">{error}</div>}

            {!loading && question && (
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
                    <div>
                        <ProgressBar current={question.question_order} />

                        <Timer
                            key={question.id}
                            seconds={question.time_limit_seconds}
                            onTick={setRemainingTime}
                            onTimeout={() => {
                                setTimeExpired(true);
                                setAllowEditing(false);
                                setAutoStopRecording(true);

                                if (mode === "recording") {
                                    return;
                                }

                                submitCurrentAnswer(true);
                            }}
                        />

                        <QuestionCard question={question} />

                        {mode === "processing" && (
                            <div className="alert-success mt-6 text-center font-medium">
                                Processing your voice response...
                            </div>
                        )}

                        <div className="card card-body mt-6">
                            {mode === "review" && (
                                <div className="alert-success mb-4 font-medium">
                                    Review your answer before submitting.
                                </div>
                            )}

                            {mode === "recording" ? (
                                <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                                    <div className="mx-auto mb-4 h-4 w-4 animate-pulse rounded-full bg-red-600" />
                                    <h3 className="text-lg font-semibold text-red-600">
                                        Recording...
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-600">
                                        Speak clearly. Your transcript will appear after recording stops.
                                    </p>
                                </div>
                            ) : (
                                <AnswerBox
                                    value={answer}
                                    disabled={!allowEditing || submitting}
                                    onChange={(e) => setAnswer(e.target.value)}
                                />
                            )}

                            <VoiceRecorder
                                key={question.id}
                                disabled={
                                    submitting ||
                                    !allowEditing ||
                                    mode === "processing"
                                }
                                autoStop={autoStopRecording}
                                onRecordingStart={handleRecordingStart}
                                onRecordingStop={handleRecordingStop}
                                onTranscriptReady={handleTranscriptReady}
                            />

                            <button
                                disabled={
                                    submitting ||
                                    mode === "recording" ||
                                    mode === "processing" ||
                                    !answer.trim()
                                }
                                onClick={() => submitCurrentAnswer(false)}
                                className="btn-primary mt-6"
                            >
                                <Send size={16} />
                                {submitting ? "Submitting..." : "Submit Answer"}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <WebcamPreview
                            active={mode === "recording"}
                            onViolation={handleViolation}
                        />

                        <div className="card card-body">
                            <div className="mb-4 flex items-center gap-2">
                                <ShieldAlert size={18} className="text-amber-600" />
                                <h3 className="font-bold text-slate-900">Violations</h3>
                            </div>

                            {violations.length === 0 ? (
                                <p className="text-sm text-slate-500">
                                    No violations detected.
                                </p>
                            ) : (
                                <ul className="space-y-2">
                                    {violations.map((violation, index) => (
                                        <li
                                            key={index}
                                            className="rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-sm text-amber-800"
                                        >
                                            {violation.type} ({(violation.confidence * 100).toFixed(0)}%)
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Interview;
