import React, { useState } from "react";

const Register = ({ setToggle, setUsers }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers((prev) => [...prev, formData]);
    setFormData({
      name: "",
      email: "",
      password: "",
      image: "",
    });
  };
  return (
    <div className="bg-white flex flex-col gap-4 w-90 rounded p-4 justify-center border border-2  ">
      <h1 className="text-2xl">Register</h1>
      <form onSubmit={handleSubmit} className=" flex flex-col gap-4">
        <input
          required
          className="border border-2 outline-none p-2 rounded"
          value={formData.name}
          type="text"
          name="name"
          placeholder="Enter name"
          onChange={handleChange}
        />

        <input
          required
          className="border border-2 outline-none p-2 rounded"
          value={formData.email}
          type="text"
          name="email"
          placeholder="Enter email"
          onChange={handleChange}
        />
        <input
          required
          className="border border-2 outline-none p-2 rounded"
          value={formData.password}
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
        />
        <input
          required
          className="border border-2 outline-none p-2 rounded"
          value={formData.image}
          type="url"
          name="image"
          placeholder="Enter image url"
          onChange={handleChange}
        />
        <button className="w-full bg-blue-500 rounded text-white p-1 text-lg">
          Register
        </button>
      </form>
      <p>
        Already have an account?{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-500 cursor-pointer"
        >
          Sign in here
        </span>
      </p>
    </div>
  );
};

export default Register;
