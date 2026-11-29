import React from "react";
import { useForm } from "react-hook-form";
const RHF = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formSubmit = (data) => {
    console.log(data);
    reset();
  };
  return (
    <div className="w-70 bg-white rounded-2 flex flex-col ml-4 p-2 gap-20 rounded">
      <form
        onSubmit={handleSubmit(formSubmit)}
        className="flex flex-col w-60 h-full p-2 gap-4 justify-center "
      >
        <input
          className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
          type="text"
          name="name"
          required
          placeholder="Enter name"
          {...register("name")}
        />
        <input
          className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
          type="email"
          name="email"
          required
          placeholder="Enter email"
          {...register("email")}
        />
        <input
          className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
          type="password"
          name="password"
          required
          placeholder="Enter password"
          {...register("password")}
        />
        <input
          className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
          type="text"
          name="imageUrl"
          placeholder="Enter imageUrl"
          {...register("imageUrl")}
        />

        {/* <Input name="name" placeholder="Enter name" />
          <Input name="email" type="email" placeholder="Enter emails" />
          <Input name="password" type="password" placeholder="Enter password" />
          <Input name="image" placeholder="Enter imgUrl" /> */}
        <button className="bg-blue-500 text-[goldenrod]  text-2xl rounded p-1">
          Submit
        </button>
      </form>
    </div>
  );
};

export default RHF;
