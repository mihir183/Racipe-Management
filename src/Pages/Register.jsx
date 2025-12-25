import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import auth from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { toast } from "react-toastify";
const Register = () => {
  const { register, handleSubmit, reset } = useForm();

  const navigate = useNavigate();

  function create(data) {
    createUserWithEmailAndPassword(auth, data.email, data.password)
      .then((res) => {
        navigate("/");
      })
      .catch((err) => {
        toast.error(err.message);
      });
  }

  return (
    <>
      <div className="flex items-center justify-center w-full h-screen">
        <div className="w-3xl bg-black px-5 py-5 text-white capitalize rounded-lg">
          <h2 className="text-[50px] font-extrabold">register</h2>
          <form onSubmit={handleSubmit(create)} className="space-y-5">
            <label htmlFor="" className="">
              email
            </label>
            <input
              type="text"
              {...register("email")}
              className="w-full bg-white py-2 px-3 rounded text-black placeholder:capitalize placeholder:text-black"
              placeholder="enter email"
              autoFocus
            />
            <label htmlFor="" className="">
              password
            </label>
            <input
              type="password"
              {...register("password")}
              className="w-full bg-white py-2 px-3 rounded text-black placeholder:capitalize placeholder:text-black"
              placeholder="enter password"
              autoFocus
            />
            <p className="capitalize text-end">
              have account{" "}
              <Link to="/" className="text-blue-500">
                signIn
              </Link>
            </p>
            <button className="capitalize w-full my-2 bg-blue-500 py-2 px-4 rounded">
              register
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
