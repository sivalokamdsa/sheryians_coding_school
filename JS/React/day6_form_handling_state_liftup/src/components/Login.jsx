import React from "react";

const Login = ({ setToggle }) => {
  return (
    <div className="bg-white flex flex-col gap-4 w-90 rounded p-4 justify-center border border-2">
      <h1 className="text-2xl">Login</h1>
      <form className=" flex flex-col gap-4">
        <input
          className="border border-2 outline-none p-2 rounded"
          type="text"
          name="Email"
          placeholder="Enter email"
        />
        <input
          className="border border-2 outline-none p-2 rounded"
          type="password"
          name="Password"
          placeholder="Enter password"
        />
        <button className="w-full bg-blue-500 rounded text-white p-1 text-lg">
          Login
        </button>
      </form>
      <p>
        Didn't have an account?{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-500 cursor-pointer"
        >
          Register here
        </span>
      </p>
    </div>
  );
};

export default Login;
