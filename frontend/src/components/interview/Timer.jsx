import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";

function Timer({ seconds, onTick, onTimeout }) {
    const [timeLeft, setTimeLeft] = useState(seconds);
    const timeoutCalled = useRef(false);
    const onTickRef = useRef(onTick);
    const onTimeoutRef = useRef(onTimeout);

    useEffect(() => {
        onTickRef.current = onTick;
        onTimeoutRef.current = onTimeout;
    });

    useEffect(() => {
        setTimeLeft(seconds);
        timeoutCalled.current = false;
    }, [seconds]);

    useEffect(() => {
        if (timeLeft <= 0) {
            if (!timeoutCalled.current) {
                timeoutCalled.current = true;
                onTickRef.current?.(0);
                onTimeoutRef.current?.();
            }
            return;
        }

        onTickRef.current?.(timeLeft);

        const interval = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timeLeft]);

    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const secs = String(timeLeft % 60).padStart(2, "0");
    const danger = timeLeft <= 10;

    return (
        <div className="card mb-6 p-6 text-center">
            <div className="mb-2 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
                <Clock size={15} />
                Time Remaining
            </div>
            <p
                className={`font-mono text-5xl font-bold tracking-tight ${
                    danger
                        ? "animate-pulse text-red-600"
                        : "text-slate-900"
                }`}
            >
                {minutes}:{secs}
            </p>
            {danger && (
                <p className="mt-2 text-sm font-medium text-red-600">
                    Less than 10 seconds remaining
                </p>
            )}
        </div>
    );
}

export default Timer;
