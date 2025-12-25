import { signInWithEmailAndPassword } from "firebase/auth";
import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import auth from "../../firebase";
import { toast } from "react-toastify";

const Login = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate()

  function login(data) {
    signInWithEmailAndPassword(auth, data.email, data.password)
      .then((res) => {
        navigate("/home");
      })
      .catch((err) => {
        toast.error(err.message);
      });
  }

  return (
    <>
      <div className="flex items-center justify-center w-full h-screen">
        <div className="w-3xl bg-black px-5 py-5 text-white capitalize rounded-lg">
          <h2 className="text-[50px] font-extrabold">login</h2>
          <form onSubmit={handleSubmit(login)} className="space-y-5">
            <label htmlFor="" className="mb-2">
              email
            </label>
            <input
              type="text"
              {...register("email")}
              className="w-full bg-white py-2 px-3 rounded text-black placeholder:capitalize placeholder:text-black"
              placeholder="enter email"
              autoFocus
            />
            <label htmlFor="" className="mb-5">
              email
            </label>
            <input
              type="password"
              {...register("password")}
              className="w-full bg-white py-2 px-3 rounded text-black placeholder:capitalize placeholder:text-black"
              placeholder="enter password"
              autoFocus
            />
            <p className="capitalize text-end">
              Don't have account{" "}
              <Link to="/register" className="text-blue-500">
                signUp
              </Link>
            </p>
            <button className="capitalize my-2 bg-blue-500 py-2 px-4 rounded">
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
