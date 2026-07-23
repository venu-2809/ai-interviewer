import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";

function VoiceRecorder({
    disabled = false,
    autoStop = false,
    onRecordingStart,
    onRecordingStop,
    onTranscriptReady,
}) {
    const recognitionRef = useRef(null);
    const transcriptBuffer = useRef("");
    const onRecordingStartRef = useRef(onRecordingStart);
    const onRecordingStopRef = useRef(onRecordingStop);
    const onTranscriptReadyRef = useRef(onTranscriptReady);
    const [supported, setSupported] = useState(true);
    const [recording, setRecording] = useState(false);

    useEffect(() => {
        onRecordingStartRef.current = onRecordingStart;
        onRecordingStopRef.current = onRecordingStop;
        onTranscriptReadyRef.current = onTranscriptReady;
    });

    useEffect(() => {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            setSupported(false);
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            transcriptBuffer.current = "";
            setRecording(true);
            onRecordingStartRef.current?.();
        };

        recognition.onresult = (event) => {
            let transcript = "";
            for (let i = 0; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript + " ";
            }
            transcriptBuffer.current = transcript.trim();
        };

        recognition.onend = () => {
            setRecording(false);
            onRecordingStopRef.current?.();
            onTranscriptReadyRef.current?.(transcriptBuffer.current);
        };

        recognition.onerror = (event) => {
            console.error("Speech Recognition Error:", event.error);
            setRecording(false);
        };

        recognitionRef.current = recognition;

        return () => {
            recognition.stop();
        };
    }, []);

    useEffect(() => {
        if (autoStop && recording && recognitionRef.current) {
            recognitionRef.current.stop();
        }
    }, [autoStop, recording]);

    function startRecording() {
        if (!recognitionRef.current) return;
        transcriptBuffer.current = "";
        recognitionRef.current.start();
    }

    function stopRecording() {
        if (!recognitionRef.current) return;
        recognitionRef.current.stop();
    }

    if (!supported) {
        return (
            <div className="alert-error mt-4">
                Speech Recognition is not supported in this browser.
            </div>
        );
    }

    return (
        <div className="mt-6 flex flex-wrap items-center gap-4">
            {!recording ? (
                <button
                    type="button"
                    disabled={disabled}
                    onClick={startRecording}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                    <Mic size={16} />
                    Start Recording
                </button>
            ) : (
                <button
                    type="button"
                    onClick={stopRecording}
                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                    <Square size={14} />
                    Stop Recording
                </button>
            )}

            {recording && (
                <div className="flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 ring-1 ring-red-200 ring-inset">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
                    <span className="text-sm font-semibold text-red-600">
                        Recording...
                    </span>
                </div>
            )}
        </div>
    );
}

export default VoiceRecorder;
