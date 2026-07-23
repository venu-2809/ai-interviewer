import { Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import CandidateDashboard from "./pages/candidate/Dashboard";
import UploadResume from "./pages/candidate/UploadResume";
import Interview from "./pages/candidate/Interview";
import InterviewSetup from "./pages/candidate/InterviewSetup";
import CandidateResults from "./pages/candidate/Results";
import AdminDashboard from "./pages/admin/Dashboard";
import InterviewDetails from "./pages/admin/InterviewDetails";
import CandidateLayout from "./layouts/CandidateLayout";
import AdminLayout from "./layouts/AdminLayout";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/candidate" element={<ProtectedRoute role="candidate"> <CandidateLayout /></ProtectedRoute>} >
                <Route path="dashboard" element={<CandidateDashboard />} />
                <Route path="upload-resume" element={<UploadResume />} />
                <Route path="interview" element={<InterviewSetup />}/>
                <Route path="interview/session" element={<Interview />}/>
                <Route path="results" element={<CandidateResults />} />
            </Route>
            <Route path="/admin" element={ <ProtectedRoute role="admin"> <AdminLayout /> </ProtectedRoute>} >
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="interview/:id" element={<InterviewDetails />} />
            </Route>
            <Route path="*" element={<NotFound />}/>
        </Routes>
    );
}

export default App;