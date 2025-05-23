import { Button, Card, CardBody, Input, Spinner, Typography } from "@material-tailwind/react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../../services/axios";
import { ErrorMessage, FormInput, LoadingMessage } from "../components/common";



const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);


        try {
            console.log(firstName, lastName, email, password);
            const response = await axiosInstance.post("/auth/signup", {
                email,
                password,
                firstName,
                lastName,
            });
            console.log(response);
            if (response.status == 201) {
                setMessage('Please wait. We\'ll redirect to you after your account created')
                setTimeout(() => {
                     navigate("/auth", {
                        state: {
                            message: "Account created successfully. Please login to continue.",
                        }
                    })
                }, 8000)
               
            }
        } catch (error) {
            setError(error.message)
            setError(error.response.data.message);
        }

        setLoading(false);
    };
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Card className="w-full max-w-md p-8 border shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <CardBody className="space-y-4">
                    <Typography variant="h2" color="blue-gray" className="text-center font-bold">
                        Hello there!
                    </Typography>
                    <Typography color="gray" className="text-center">
                        Please sign up for a new account
                    </Typography>
                    <form className='space-y-3' onSubmit={handleSubmit}>
                        <FormInput label={"First name"} onChange={(e) => setFirstName(e.target.value)} type={'text'} value={firstName}></FormInput>
                        <FormInput label={"Last name"} onChange={(e) => setLastName(e.target.value)} type={'text'} value={lastName}></FormInput>
                        <FormInput label={"Email"} onChange={(e) => setEmail(e.target.value)} type={'email'} value={email}></FormInput>
                        <FormInput label={"Password"} onChange={(e) => setPassword(e.target.value)} type={'password'} value={password}></FormInput>

                        <Button
                            type="submit"
                            className="w-full"
                            color="blue"
                            ripple="light"
                        >
                            {loading ? <Spinner className="mx-auto" /> : "Login"}
                        </Button>
                    </form>
                    {message && <LoadingMessage message={message} useSpinner={true} />}
                    <ErrorMessage error={error} />

                    <div className="text-center space-y-3">
                        <div className="flex items-center justify-center gap-2">
                            <span className="text-gray-700">Already have an account?</span>
                            <Link to='/auth' className="text-blue-500 hover:text-blue-700 font-medium">
                                Log in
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

export default Register; 