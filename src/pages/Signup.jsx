import React, { useState } from "react";
import googleIcon from "../assets/icons/google.svg";
import openeye from "../assets/icons/showpassword.svg";
import closedeye from "../assets/icons/hidepassword.svg";


const Signup = () => {
  const [inputValues, setInputValues] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setPasswordPreference] = useState({
    firstPassword: false,
    secondPassword: false,
  });

  return (
    <>
      <nav className="w-screen px-6 py-5">
        <p className="text-3xl font-semibold text-[#6190E8]">TripLogz</p>
      </nav>
      <div className="w-full flex flex-col gap-[1rem] text-center mt-15">
        <h3 className="text-3xl font-semibold">Create Account</h3>
        <p className="text-gray-700 my-2">
          <span className="text-[#6190E8]">Welcome aboard!</span>
          <br /> Let's make every trip unforgettable.
        </p>

        <input
          type="email"
          value={inputValues.username}
          onChange={(e) => {
            setInputValues({ ...inputValues, username: e.target.value });
          }}
          placeholder="Email address"
          required
          className="border-1 w-[20rem] p-3 m-auto rounded-[1.5rem] border-gray-300 focus:outline-none focus:border-[#406AFF]"
        />

        <div className="relative w-[20rem] m-auto">
          <input
            type={showPassword.firstPassword ? `text` : `password`}
            value={inputValues.password}
            onChange={(e) => {
              setInputValues({ ...inputValues, password: e.target.value });
            }}
            placeholder="Password"
            required
            className="border-1 w-[20rem] p-3 m-auto rounded-[1.5rem] border-gray-300 focus:outline-none focus:border-[#406AFF]"
          />
          {inputValues.password !== "" ? (
            <img
              src={showPassword.firstPassword ? openeye : closedeye}
              className="h-[1rem] absolute top-4 left-72 cursor-pointer"
              onClick={() => {
                setPasswordPreference({
                  ...showPassword,
                  firstPassword: !showPassword.firstPassword,
                });
              }}
            />
          ) : null}
        </div>
        <div className="relative w-[20rem] m-auto">
          <input
            type={showPassword.secondPassword ? `text` : `password`}
            value={inputValues.confirmPassword}
            onChange={(e) => {
              setInputValues({
                ...inputValues,
                confirmPassword: e.target.value,
              });
            }}
            placeholder="Confirm Password"
            required
            className="border-1 w-[20rem] p-3 m-auto rounded-[1.5rem] border-gray-300 focus:outline-none focus:border-[#406AFF]"
          />
          {inputValues.confirmPassword!== "" ? (
            <img
              src={showPassword.secondPassword ? openeye : closedeye}
              className="h-[1rem] absolute top-4 left-72 cursor-pointer"
              onClick={() => {
                setPasswordPreference({
                  ...showPassword,
                  secondPassword: !showPassword.secondPassword,
                });
              }}
            />
          ) : null}
        </div>
        <button className="w-[20rem] m-auto bg-gradient-to-r from-[#4568DC] to-[#B06AB3] text-white p-3 rounded-[1.5rem] font-semibold cursor-pointer">
          Create Account
        </button>

        <div className="flex items-center w-[20rem] m-auto my-2">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-4 text-gray-600 text-sm font-medium">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        <div className="w-[20rem] p-3 border border-gray-400 rounded-[1.5rem] m-auto cursor-pointer flex justify-center gap-[0.5rem] items-center">
          <img src={googleIcon} className="h-[1.5rem]" />
          Signup with Google
        </div>
      </div>
    </>
  );
};

export default Signup;
