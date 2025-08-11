import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Input, Stack, Box } from '@chakra-ui/react';
import { useToast } from '@chakra-ui/react';

export default function Register() {
    const [userDetails, setUserDetails] = useState({
        name: "",
        email: "",
        password: "",
        age: ""
    });

    const [message, setMessage] = useState({
        type: "",
        text: ""
    });

    const toast = useToast();

    useEffect(() => {
        if (message.type === "success") {
            toast({
                title: 'Account created.',
                description: "We've created your account for you.",
                status: 'success',
                duration: 5000,
                isClosable: true,
            });
        } else if (message.type === "error") {
            toast({
                title: 'Creation failed.',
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

    function handleInput(event) {
        setUserDetails(prevState => ({
            ...prevState,
            [event.target.name]: event.target.value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        console.log("Submitting form with data:", userDetails);

        fetch("http://localhost:8000/register", {
            method: "POST",
            body: JSON.stringify(userDetails),
            headers: {
                "Content-Type": "application/json"
            }
        })
            .then(async (response) => {
                if (!response.ok) {
                    const err = await response.json();
                    throw new Error(err.message || "Failed to Register");
                }
                return response.json();
            })
            .then((data) => {
                setMessage({ type: "success", text: toast });
                setUserDetails({
                    name: "",
                    email: "",
                    password: "",
                    age: ""
                });
            })
            .catch((err) => {
                console.error(err);
                setMessage({ type: "error", text: err.message });
            });
    }

    return (
        <section className="size-full">
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 bg-[url('https://img.freepik.com/free-vector/dark-background-with-neon-lines_23-2148931032.jpg')] bg-cover bg-center bg-no-repeat">
                <div className="rounded-lg shadow-lg max-w-md w-full border-solid border-3">
                    <form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-6">
                            <h1 className="text-2xl font-semibold text-center text-white mb-6">REGISTRATION</h1>
                            <Stack spacing={4} w="80%" className="mx-11">
                                <Input
                                    variant='flushed'
                                    placeholder='Enter Name'
                                    className="w-[80%] h-16 p-6 text-xl text-white indent-2"
                                    value={userDetails.name}
                                    name="name"
                                    type="text"
                                    required
                                    onChange={handleInput}
                                />
                                <Input
                                    variant='flushed'
                                    placeholder='Enter Email'
                                    className="w-[80%] h-16 p-6 text-lg text-white indent-2"
                                    value={userDetails.email}
                                    name="email"
                                    type="email"
                                    required
                                    onChange={handleInput}
                                />
                                <Input
                                    variant='flushed'
                                    placeholder='Enter Password'
                                    className="w-[80%] h-16 p-6 text-lg text-white indent-2"
                                    value={userDetails.password}
                                    name="password"
                                    type="password"
                                    required
                                    onChange={handleInput}
                                />
                                <Input
                                    variant='flushed'
                                    placeholder='Enter Age'
                                    className="w-[60%] h-16 p-6 text-lg text-white indent-2"
                                    value={userDetails.age}
                                    name="age"
                                    type="number"
                                    required
                                    onChange={handleInput}
                                />
                            </Stack>
                            <div className="flex justify-center w-[100%] ">
                                <Box
                                    as='button'
                                    p={3}
                                    color='white'
                                    fontWeight='bold'
                                    borderRadius='md'
                                    bgGradient='linear(to-r, teal.500, blue.500)'
                                    type="submit"
                                    className="mt-4 opacity-10 md:opacity-100 w-[80%] p-4 mx-10 gap-20"
                                    _hover={{
                                        bgGradient: 'linear(to-r, red.500, yellow.500)',
                                    }}
                                >
                                    Register
                                </Box>
                            </div>
                            <p className="text-center mt- text-white">
                                Already Registered? <Link to="/login" className="text-orange-500 hover:text-green-400 ">Login</Link>
                            </p>
                            {/* {message.type === "success" && <p className="text-green-500 mt-2 text-center">{message.text}</p>}
                            {message.type === "error" && <p className="text-red-500 mt-2 text-center">{message.text}</p>} */}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
