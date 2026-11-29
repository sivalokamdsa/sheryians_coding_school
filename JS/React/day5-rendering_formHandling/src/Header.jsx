import React from "react";

const Header = () => {
  return (
    <div className="bg-[purple] text-wheat fixed top-0 h-20 w-full p-4 flex items-center justify-between">
      <h1 className="text-2xl">Form Handling</h1>
      <div className="flex gap-20">
        <p>Home</p>
        <p>Contact</p>
        <p>About</p>
      </div>
      <div id="cart"></div>
    </div>
  );
};

export default Header;
