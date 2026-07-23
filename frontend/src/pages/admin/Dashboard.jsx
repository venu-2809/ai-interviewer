import { useEffect, useState } from "react";
import SummaryCard from "../../components/admin/SummaryCard";
import InterviewTable from "../../components/admin/InterviewTable";
import PageHeader from "../../components/ui/PageHeader";
import LoadingState from "../../components/ui/LoadingState";
import {
    getDashboardSummary,
    getInterviews,
} from "../../services/adminService";

function Dashboard() {
    const [summary, setSummary] = useState(null);
    const [interviews, setInterviews] = useState([]);

    useEffect(() => {
        async function loadDashboard() {
            try {
                const summaryData = await getDashboardSummary();
                const interviewData = await getInterviews();
                setSummary(summaryData);
                setInterviews(interviewData);
            } catch (error) {
                console.error(error);
            }
        }

        loadDashboard();
    }, []);

    if (!summary) return <LoadingState message="Loading dashboard..." />;

    return (
        <div>
            <PageHeader
                label="Admin Portal"
                title="Dashboard"
                subtitle="Monitor candidates, interviews, and performance at a glance."
            />

            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
                <SummaryCard title="Candidates" value={summary.total_candidates} />
                <SummaryCard title="Interviews" value={summary.total_interviews} />
                <SummaryCard title="Completed" value={summary.completed_interviews} />
                <SummaryCard title="Running" value={summary.running_interviews} />
                <SummaryCard title="Average Score" value={summary.average_score} />
            </div>

            <InterviewTable interviews={interviews} />
        </div>
    );
}

export default Dashboard;
