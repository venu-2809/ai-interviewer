import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BrainCircuit, Shield, Sparkles } from "lucide-react";
import authService from "../../services/authService";

function AuthBrandPanel() {
    return (
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-slate-900 via-brand-900 to-brand-700 p-12 text-white lg:flex lg:w-1/2 lg:flex-col lg:justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_45%)]" />
            <div className="relative">
                <div className="mb-8 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                        <BrainCircuit size={22} />
                    </div>
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
                            AI Interview Platform
                        </p>
                    </div>
                </div>
                <p className="section-label mb-4 text-blue-200">
                    Join the Platform
                </p>
                <h2 className="max-w-lg text-4xl font-bold leading-tight">
                    Create your account and start your interview journey.
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-blue-100/90">
                    Register as a candidate to upload your resume, take AI-proctored
                    interviews, and receive detailed performance feedback.
                </p>
            </div>
            <div className="relative space-y-4">
                <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <Shield className="mt-0.5 shrink-0 text-blue-200" size={18} />
                    <div>
                        <p className="font-semibold">Secure Proctoring</p>
                        <p className="mt-1 text-sm text-blue-100/80">
                            Fair assessments with webcam monitoring and violation tracking.
                        </p>
                    </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <Sparkles className="mt-0.5 shrink-0 text-blue-200" size={18} />
                    <div>
                        <p className="font-semibold">Instant Results</p>
                        <p className="mt-1 text-sm text-blue-100/80">
                            Get scored feedback immediately after completing your interview.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        setLoading(true);
        try {
            await authService.register({
                username: formData.username,
                email: formData.email,
                password: formData.password,
            });
            setSuccess("Registration successful.");
            setTimeout(() => { navigate("/"); }, 1500);
        } catch (err) {
            setError(err.response?.data?.detail || "Registration Failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <AuthBrandPanel />

            <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
                <div className="w-full max-w-md">
                    <div className="mb-8 lg:hidden">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                                <BrainCircuit size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                                    SHNOOR
                                </p>
                                <p className="font-bold text-slate-900">AI Interview</p>
                            </div>
                        </div>
                    </div>

                    <div className="card card-body">
                        <p className="section-label mb-2">Get started</p>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            Create your account
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Register to access the AI interview platform.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                            <div>
                                <label htmlFor="username" className="mb-2 block text-sm font-medium text-slate-700">
                                    Username
                                </label>
                                <input
                                    id="username"
                                    type="text"
                                    name="username"
                                    placeholder="Your username"
                                    className="input-field"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="you@company.com"
                                    className="input-field"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Create a password"
                                    className="input-field"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-slate-700">
                                    Confirm password
                                </label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    className="input-field"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {error && <div className="alert-error">{error}</div>}
                            {success && <div className="alert-success">{success}</div>}

                            <button type="submit" disabled={loading} className="btn-primary w-full">
                                {loading ? "Creating account..." : "Create Account"}
                            </button>
                        </form>

                        <p className="mt-6 text-center text-sm text-slate-500">
                            Already have an account?
                            <Link to="/" className="ml-1.5 font-semibold text-brand-600 hover:text-brand-700">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
