import { Button, Card, CardBody, Input, Spinner, Typography } from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axiosInstance from "../../../services/axios";
import { ErrorMessage, FormInput, LoadingMessage } from "../components/common";



const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const location = useLocation();

    useEffect(() => {
        if (location.state?.message) {
            setMessage(location.state.message);
        }
    }, [location.state]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axiosInstance.post("/auth/login", {
                email,
                password,
            });
            if (response.data.success) { 
                setTimeout(() => {
                    setLoading(false)
                    window.location.href = "/";
                }, 2000)
            }
        } catch (error) {
            setError(error.response?.data?.message || error.message);
        }  
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Card className="w-full max-w-md p-8 border shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <CardBody className="space-y-6">
                    <Typography variant="h2" color="blue-gray" className="text-center font-bold">
                        Welcome Back
                    </Typography>
                    <Typography color="gray" className="text-center">
                        Please login to your account
                    </Typography>

                    <form className='space-y-4' onSubmit={handleSubmit}>
                        <FormInput
                            type="email"
                            label="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <FormInput
                            type="password"
                            label="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <Button
                            type="submit"
                            className="w-full"
                            color="blue"
                            ripple="light"
                        >
                            {loading ? <Spinner className="mx-auto" /> : "Login"}
                        </Button>
                    </form>

                    {message && <LoadingMessage message={message} useSpinner={false} />}
                    <ErrorMessage error={error} />

                    <div className="text-center space-y-3">
                        <div className="flex items-center justify-center gap-2">
                            <span className="text-gray-700">Don't have an account?</span>
                            <Link to='/auth/register' className="text-blue-500 hover:text-blue-700 font-medium">
                                Register
                            </Link>
                        </div>
                        <Typography variant="small" color="gray" className="text-center">
                            By continuing, you agree to our Terms & Conditions
                        </Typography>
                    </div>
                </CardBody>
            </Card>
        </div>
    )
}

export default Login;