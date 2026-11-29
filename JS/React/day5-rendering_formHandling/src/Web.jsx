import React, { useState } from "react";

const Web = () => {
  //   const [name, setName] = useState("");
  //   const [email, setEmail] = useState("");
  //   const [password, setPassword] = useState("");
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;
    console.log("hanlde change", e.target.name);
    // setFormData({ ...formData, [e.target.name]: e.target.value });
    setFormData({ ...formData, [name]: value });
    console.log("formData", formData);
  };

  return (
    <div className="flex justify-center items-center h-[100vh]">
      <form className="flex flex-col gap-5 w-60 justify-start items-center w-full ">
        <input
          name="name"
          onChange={(e) => {
            handleChange(e);
          }}
          className="border-2"
          type="text"
          placeholder="Name"
        />
        <input
          name="email"
          onChange={(e) => {
            handleChange(e);
          }}
          className="border-2"
          type="text"
          placeholder="Email"
        />
        <input
          name="password"
          onChange={(e) => {
            handleChange(e);
          }}
          className="border-2"
          type="text"
          placeholder="Password"
        />
        <h1>This is the entered Name - {formData.name}</h1>
        <h1>This is the entered Email - {formData.email}</h1>
        <h1>This is the entered Password - {formData.password}</h1>
      </form>
    </div>
  );
};

export default Web;
