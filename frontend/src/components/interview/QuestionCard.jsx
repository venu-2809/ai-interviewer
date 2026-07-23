function QuestionCard({ question }) {
    return (
        <div className="card card-body">
            <p className="section-label mb-2">
                Question {question.question_order} of 20
            </p>
            <h2 className="text-xl font-bold leading-snug text-slate-900 md:text-2xl">
                {question.question_text}
            </h2>
        </div>
    );
}

export default QuestionCard;
