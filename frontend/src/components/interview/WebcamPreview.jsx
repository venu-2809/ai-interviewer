import { useEffect, useRef } from "react";
import Webcam from "react-webcam";
import { Camera } from "lucide-react";
import { detectObjects, loadObjectDetectionModel } from "../../services/ai/objectDetectionService";
import ViolationEngine from "../../services/ai/violationEngine";

function WebcamPreview({ active, onViolation }) {
    const webcamRef = useRef(null);
    const canvasRef = useRef(null);
    const engineRef = useRef(new ViolationEngine());

    useEffect(() => {
        loadObjectDetectionModel();
    }, []);

    useEffect(() => {
        if (!active) return;

        const interval = setInterval(async () => {
            if (!webcamRef.current || !canvasRef.current) {
                return;
            }

            const video = webcamRef.current.video;

            if (!video || video.readyState !== 4) {
                return;
            }

            const predictions = await detectObjects(video);
            const violations = engineRef.current.process(predictions);

            if (violations.length > 0) {
                console.log("Violations:", violations);
                onViolation?.(violations);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [active]);

    return (
        <div className="card overflow-hidden">
            <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
                <Camera size={16} className="text-brand-600" />
                <p className="text-sm font-semibold text-slate-700">
                    Proctoring Camera
                </p>
                {active && (
                    <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600 ring-1 ring-red-200 ring-inset">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                        Live
                    </span>
                )}
            </div>
            <div className="flex justify-center bg-slate-900 p-3">
                <Webcam
                    ref={webcamRef}
                    audio={false}
                    mirrored
                    screenshotFormat="image/jpeg"
                    className="aspect-video w-full max-w-[420px] rounded-lg object-cover"
                    videoConstraints={{
                        width: 1280,
                        height: 720,
                        facingMode: "user",
                    }}
                />
                <canvas
                    ref={canvasRef}
                    width={1280}
                    height={720}
                    style={{ display: "none" }}
                />
            </div>
        </div>
    );
}

export default WebcamPreview;
