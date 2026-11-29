import React, { useRef, useState } from "react";
import Input from "./Input";
const Form = () => {
  const formRef = useRef({});
  const [products, setProducts] = useState([]);
  console.log(products);

  const handleSubmit = (e) => {
    e.preventDefault();
    let obj = {
      pName: formRef.current.name.value,
      pEmail: formRef.current.email.value,
      pPassword: formRef.current.password.value,
      pImageUrl: formRef.current.imageUrl.value,
    };
    setProducts([...products, obj]);
  };
  return (
    <div className="w-70 bg-white rounded-2 flex flex-col ml-4 p-2 gap-20 rounded">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-60 h-full p-2 gap-4 justify-center "
      >
        <input
          className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
          type="text"
          name="name"
          required
          placeholder="Enter name"
          ref={(e) => {
            formRef.current.name = e;
          }}
        />
        <input
          className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
          type="email"
          name="email"
          required
          placeholder="Enter email"
          ref={(e) => {
            formRef.current.email = e;
          }}
        />
        <input
          className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
          type="password"
          name="password"
          required
          placeholder="Enter password"
          ref={(e) => {
            formRef.current.password = e;
          }}
        />
        <input
          className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
          type="text"
          name="imageUrl"
          placeholder="Enter imageUrl"
          ref={(e) => {
            formRef.current.imageUrl = e;
          }}
        />

        {/* <Input name="name" placeholder="Enter name" />
        <Input name="email" type="email" placeholder="Enter emails" />
        <Input name="password" type="password" placeholder="Enter password" />
        <Input name="image" placeholder="Enter imgUrl" /> */}
        <button className="bg-blue-500 text-[goldenrod]  text-2xl rounded p-1">
          Submit
        </button>
      </form>
      {products.map((product) => {
        return (
          <div className="mb-2 bg-[beige]">
            <h1>{product.pName}</h1>
            <h2>{product.pEmail}</h2>
          </div>
        );
      })}
    </div>
  );
};

export default Form;
