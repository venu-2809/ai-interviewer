import api from "./api";

const interviewService = {

    async getCurrentInterview() {
        const response = await api.get("/interview/current");
        return response.data;
    },

    async startInterview() {
        const response = await api.post("/interview/start");
        return response.data;
    },

    async submitAnswer(data) {
        const response = await api.post("/interview/answer", data);
        return response.data;
    },

    async getInterviewResult() {
        const response = await api.get("/interview/result");
        return response.data;
    },

};

export default interviewService;