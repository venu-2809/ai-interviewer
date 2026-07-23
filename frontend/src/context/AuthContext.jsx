import { createContext, useContext, useEffect, useState } from "react";
import authService from "../services/authService";
import {getToken,setToken,removeToken} from "../utils/token";
const AuthContext = createContext();
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const loadUser = async () => {
            const token = getToken();
            if (!token) {
                setLoading(false);
                return;
            }
            try {
                const currentUser = await authService.getCurrentUser();
                setUser(currentUser);
            } catch {
                removeToken();
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        loadUser();
    }, []);
    const login = async (credentials) => {
        const response = await authService.login(credentials);
        setToken(response.access_token);
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
        return currentUser;
    };
    const logout = () => {removeToken();setUser(null);};
    return (
        <AuthContext.Provider value={{user,loading,login,logout}}>
            {children}
        </AuthContext.Provider>
    );
}
export const useAuth = () => useContext(AuthContext);
