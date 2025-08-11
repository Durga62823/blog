import { useState, useContext, useEffect } from "react";
import { Input, Stack, Box } from '@chakra-ui/react';
import { Link, useNavigate } from "react-router-dom";
import { useToast } from '@chakra-ui/react';
import { UserContext } from '../context/userConText';


export default function Login() {
    const loggedInData = useContext(UserContext);
    const navigate = useNavigate();
    const toast = useToast();

    const [userCreds, setUserCreds] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState({
        type: "",
        text: ""
    });

    function handleInput(event) {
        setUserCreds((prevState) => ({
            ...prevState,
            [event.target.name]: event.target.value,
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        fetch("http://localhost:8000/login", {
            method: "POST",
            body: JSON.stringify(userCreds),
            headers: {
                "Content-Type": "application/json"
            }
        })
            .then((response) => {
                

                if (response.status === 404) {
                    setMessage({ type: "error", text:toast });
                }
                else if (response.status === 403) {
                    setMessage({ type: "error1", text: toast });
                }
               
                if (!response.ok) {
                    throw new Error(`Error: ${response.status}`);
                }


                setTimeout(() => {
                    setMessage({ type: "invisible-msg", text: " `" })
                }, 5000)

                return response.json();


            })
            .then((data) => {

                if (data.token !== undefined) {
                    localStorage.setItem("hello", JSON.stringify(data));

                    loggedInData.setLoggedUser(data);
                    

                    navigate("/homepage");
                }

            })
            .catch((err) => {
                console.log(err);
            })


    }
    setTimeout(() => {
        setMessage({ type: "invisible-msg", text: " " });
    }, 5000);




    useEffect(() => {
        if (message.type === "success") {
            toast({
                title: 'Login succesfully',
                description: "",
                status: 'success',
                duration: 5000,
                isClosable: true,
            });
        }
        else if (message.type === "error") {
            toast({
                title: "Username or Email Doesn't Exist",
                description: "We've encountered an error.",
                status: 'error',
                duration: 5000,
                isClosable: true,
            });

        } else if (message.type === "error1") {
            toast({
                title: "Incorrect Password",
                description: "We've encountered an error.",
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        }

        if (message.type) {
            const timeoutId = setTimeout(() => {
                setMessage({ type: "", text: "" });
            }, 5000);

            return () => clearTimeout(timeoutId);
        }
    }, [message, toast]);


    return (
        <section className="size-full">
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 bg-[url('https://img.freepik.com/free-vector/dark-background-with-neon-lines_23-2148931032.jpg')] bg-cover bg-center bg-no-repeat">
                <div className="rounded-lg shadow-lg max-w-md w-full border-solid border-3">
                    <form onSubmit={handleSubmit} className="">
                        <div className="flex flex-col gap-6">
                            <h1 className="text-2xl font-semibold text-center text-white mb-6">Login Form</h1>
                            <Stack spacing={4} w="80%" className="mx-10 gap-20">
                            <Input
                                    variant='flushed'
                                    placeholder='Enter Email'
                                    className="w-[80%] h-16 p-10 text-lg text-white indent-2 gap-20 hover:opacity-50"
                                    value={userCreds.email}
                                    name="email"
                                    type="email"
                                    required
                                    onChange={handleInput}
                                />
                                <Input
                                    variant='flushed'
                                    placeholder='Enter Password'
                                    className="w-[80%] h-16 p-10 text-lg text-white indent-2 gap-20 hover:opacity-50"
                                    value={userCreds.password}
                                    name="password"
                                    type="password"
                                    required
                                    onChange={handleInput}
                                />
                            </Stack>
                            <Box
                                type='submit'
                                as='button'
                                p={3}
                                color='white'
                                fontWeight='bold'
                                borderRadius='md'
                                onClick={handleSubmit}
                                bgGradient='linear(to-r, teal.500, blue.500)'
                                className="mt-4 opacity-10 md:opacity-100 w-[80%] p-4 mx-10 gap-20"
                                _hover={{
                                    bgGradient: 'linear(to-r, red.500, yellow.500)',
                                }}
                            >
                                Login
                            </Box>
                            <p className="text-center mt-4 text-white">
                                Create a new Account? <Link to="/" className="text-orange-500 hover:underline">Register</Link>
                            </p>
                            {message.type === "success" && <p className="text-green-500 mt-2 text-center">{message.text}</p>}
                            {message.type === "error" && <p className="text-red-500 mt-2 text-center">{message.text}</p>}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );

}