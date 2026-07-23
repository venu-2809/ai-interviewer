function AnswerBox({ value, onChange, disabled = false }) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">
                Your Answer
            </label>
            <textarea
                rows={8}
                value={value}
                onChange={onChange}
                disabled={disabled}
                placeholder={
                    disabled
                        ? "Answer cannot be edited."
                        : "Type your answer here or use voice recording..."
                }
                className={`input-field resize-none ${
                    disabled
                        ? "cursor-not-allowed bg-slate-100 text-slate-600"
                        : ""
                }`}
            />
            <div className="flex justify-end text-xs text-slate-400">
                {value.length} characters
            </div>
        </div>
    );
}

export default AnswerBox;
