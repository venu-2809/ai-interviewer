import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Upload, CheckCircle2 } from "lucide-react";
import resumeService from "../../services/resumeService";
import PageHeader from "../../components/ui/PageHeader";

function UploadResume() {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const loadResume = async () => {
            try {
                const data = await resumeService.getResume();
                if (data.uploaded) {
                    setResume(data);
                }
            } catch (err) {
                console.log(err);
            }
        };

        loadResume();
    }, []);

    const handleUpload = async () => {
        if (!file) {
            setError("Please choose a resume.");
            return;
        }

        setLoading(true);
        setError("");
        setMessage("");

        try {
            const response = await resumeService.uploadResume(file);
            setMessage(response.message);

            const data = await resumeService.getResume();
            if (data.uploaded) {
                setResume(data);
            }

            setTimeout(() => {
                navigate("/candidate/dashboard");
            }, 1000);
        } catch (err) {
            setError(err.response?.data?.detail || "Upload failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <PageHeader
                label="Profile Setup"
                title="Upload Resume"
                subtitle="Upload your resume to personalize your AI interview experience."
            />

            <div className="mx-auto max-w-2xl">
                <div className="card card-body">
                    {resume && (
                        <div className="alert-success mb-6 flex items-start gap-3">
                            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                            <div>
                                <p className="font-semibold">Resume uploaded</p>
                                <p className="mt-1 text-sm">{resume.filename}</p>
                            </div>
                        </div>
                    )}

                    <label
                        htmlFor="resume-upload"
                        className="group block w-full cursor-pointer rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-10 text-center transition hover:border-brand-400 hover:bg-brand-50/40"
                    >
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-sm ring-1 ring-slate-200 transition group-hover:scale-105">
                            <FileText size={28} />
                        </div>
                        <p className="text-lg font-semibold text-slate-800">
                            Click to choose your resume
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                            PDF or DOCX files only
                        </p>
                    </label>

                    <input
                        id="resume-upload"
                        type="file"
                        accept=".pdf,.docx"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="hidden"
                    />

                    {file && (
                        <div className="mt-5 rounded-xl border border-brand-200 bg-brand-50 p-4">
                            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                                Selected File
                            </p>
                            <p className="mt-1 break-all font-semibold text-slate-800">
                                {file.name}
                            </p>
                        </div>
                    )}

                    {error && <div className="alert-error mt-5">{error}</div>}
                    {message && <div className="alert-success mt-5">{message}</div>}

                    <button
                        onClick={handleUpload}
                        disabled={loading}
                        className="btn-primary mt-6 w-full"
                    >
                        <Upload size={16} />
                        {loading
                            ? "Uploading..."
                            : resume
                                ? "Replace Resume"
                                : "Upload Resume"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default UploadResume;
