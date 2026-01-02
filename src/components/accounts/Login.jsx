import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:8000/api/login",
        data,
       
      );


      reset();
      navigate("/");
    } catch (error) {
      
      console.log(error);
    }
  };

  return (
    <div className="app-container">
      <div className="lg:mt-24 px-4 lg:mb-24">
        <h1 className="text-2xl font-bold flex justify-center mt-10">Login</h1>
        <form
          className="flex mt-6 flex-col gap-6 items-center justify-center"
          onSubmit={handleSubmit(onSubmit)}
        >
          <input
            className="border-gray-400 p-3 border w-full max-w-md rounded-lg"
            type="text"
            placeholder="Email"
            {...register("email", { required: true })}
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

          <div className="w-full max-w-md flex justify-start">
            <Link
              to="/forgot-password"
              className="text-blue-600 hover:underline text-sm"
            >
              Forgot Password
            </Link>
          </div>

          <button
            type="submit"
            className="bg-black text-white text-md px-8 cursor-pointer py-2 rounded-lg "
          >
            Submit
          </button>
        </form>

        <Link
          to="/sign-up"
          className="mt-4 text-blue-600 hover:underline text-sm"
        >
          Create Account
        </Link>
      </div>
    </div>
  );
};

export default Login;