import { useEffect, useState } from "react"
import axiosInstance from "../../../services/axios";



const useAuth = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [isAuthenticated, setIsAuthenticated] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {

        const sessionVerifier = async () => {
            try {
                console.log("verifying session");
                const response = await axiosInstance.get('/auth/session-validation')
                if (response.status == 200) {
                    console.log("Session is valid");
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }
            }
            catch (error) {
                setIsAuthenticated(false);
            }
            finally {
                setIsLoading(false);
            }
        }
        sessionVerifier();
    }, []);
    return { isLoading, isAuthenticated, user };
}
export default useAuth;
