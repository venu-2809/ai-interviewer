import api from "./api";

export const getDashboardSummary = async () => {
    const response = await api.get("/admin/dashboard");
    return response.data;
};

export const getInterviews = async () => {
    const response = await api.get("/admin/interviews");
    return response.data;
};

export const getInterviewDetails = async (id) => {
    const response = await api.get(`/admin/interview/${id}`);
    return response.data;
};