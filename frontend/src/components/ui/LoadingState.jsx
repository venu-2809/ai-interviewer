import { Loader2 } from "lucide-react";

function LoadingState({ message = "Loading..." }) {
    return (
        <div className="flex min-h-[320px] flex-col items-center justify-center gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-brand-600" />
            <p className="text-sm font-medium text-slate-500">{message}</p>
        </div>
    );
}

export default LoadingState;
