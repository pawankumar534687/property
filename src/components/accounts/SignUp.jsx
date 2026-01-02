import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { loginAccess } from "../../features/authSlice";
import { useDispatch } from "react-redux";

const SignUp = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()


    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const submit = async (data) => {
        try {
            const response = await axios.post(
                "http://localhost:8000/api/sign-up",
                data,

            );

            const resulte = response.data

            if (resulte.token) {
                dispatch(loginAccess(resulte.token))
                reset();
                navigate("/");

            }



        } catch (error) {
            console.log("Backend Error:", error.response?.data);
        }
    };

    return (
        <div className="app-container">
            <div className="lg:mt-24 px-4 lg:mb-24">
                <h1 className="text-2xl font-bold flex justify-center mt-10">Signup</h1>

                <form
                    className="flex mt-6 flex-col gap-6 items-center justify-center"
                    onSubmit={handleSubmit(submit)}
                >
                    <input
                        className="border-gray-400 p-3 border w-full max-w-md rounded-lg"
                        type="text"
                        placeholder="name"
                        {...register("name", { required: true })}
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm">Name is required</p>
                    )}

                    <input
                        className="border-gray-400 p-3 border w-full max-w-md rounded-lg"
                        type="text"
                        placeholder="Email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Invalid email address",
                            },
                        })}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm">{errors.email.message}</p>
                    )}

                    <input
                        className="border-gray-400 p-3 border w-full max-w-md rounded-lg"
                        type="password"
                        placeholder="Password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 8,
                                message: "Password must be at least 8 characters",
                            },
                        })}
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm">{errors.password.message}</p>
                    )}

                    <button
                        type="submit"
                        className="bg-black text-white text-md px-8 py-2 rounded-lg"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SignUp;