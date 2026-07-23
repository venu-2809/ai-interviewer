function DashboardCard({
    title,
    children,
}) {
    return (
        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-4">
                {title}
            </h2>
            {children}
        </div>
    );
}
export default DashboardCard;