import api from "./api";

const violationService = {

    createViolation(data) {

        return api.post("/violations", data);

    }

};

export default violationService;