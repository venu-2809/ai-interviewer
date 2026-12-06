import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BrainCircuit, Shield, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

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
                    Next-Gen Interview Platform
                </p>
                <h2 className="max-w-lg text-4xl font-bold leading-tight">
                    Secure, AI-powered interviews that candidates trust.
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-blue-100/90">
                    Conduct proctored AI interviews with real-time monitoring,
                    voice responses, and actionable evaluation reports.
                </p>
            </div>
            <div className="relative space-y-4">
                <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <Shield className="mt-0.5 shrink-0 text-blue-200" size={18} />
                    <div>
                        <p className="font-semibold">Enterprise Security</p>
                        <p className="mt-1 text-sm text-blue-100/80">
                            AI proctoring, webcam monitoring, and violation detection.
                        </p>
                    </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <Sparkles className="mt-0.5 shrink-0 text-blue-200" size={18} />
                    <div>
                        <p className="font-semibold">Smart Evaluation</p>
                        <p className="mt-1 text-sm text-blue-100/80">
                            Automated scoring with detailed feedback for every response.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const user = await login(formData);
            if (user.role === "admin")
                navigate("/admin/dashboard");
            else
                navigate("/candidate/dashboard");
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail || "Login Failed");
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
                                    Personal Project
                                </p>
                                <p className="font-bold text-slate-900">AI Interview</p>
                            </div>
                        </div>
                    </div>

                    <div className="card card-body">
                        <p className="section-label mb-2">Welcome back</p>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            Sign in to your account
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Access your dashboard to manage or take interviews.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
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
                                    placeholder="Enter your password"
                                    className="input-field"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {error && <div className="alert-error">{error}</div>}

                            <button type="submit" disabled={loading} className="btn-primary w-full">
                                {loading ? "Signing in..." : "Sign In"}
                            </button>
                        </form>

                        <p className="mt-6 text-center text-sm text-slate-500">
                            Don&apos;t have an account?
                            <Link to="/register" className="ml-1.5 font-semibold text-brand-600 hover:text-brand-700">
                                Create account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
