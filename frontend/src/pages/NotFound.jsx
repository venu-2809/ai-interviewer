import { Link } from "react-router-dom";
import { Home, BrainCircuit } from "lucide-react";

function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
            <div className="card card-body max-w-md text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-white">
                    <BrainCircuit size={28} />
                </div>
                <p className="section-label mb-2">Error 404</p>
                <h1 className="text-3xl font-bold text-slate-900">
                    Page Not Found
                </h1>
                <p className="mt-3 text-slate-500">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link to="/" className="btn-primary mt-8 inline-flex">
                    <Home size={16} />
                    Back to Home
                </Link>
            </div>
        </div>
    );
}

export default NotFound;
