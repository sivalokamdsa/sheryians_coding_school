import React from "react";

const Input = ({ name, type, imgSrc, placeholder }) => {
  const typeval = type ? type : "text";
  return (
    <input
      className="border border-2 border-[lightseagreen] outline:none p-1 rounded mb-2"
      name={name}
      type={typeval}
      placeholder={placeholder}
    />
  );
};

export default Input;
