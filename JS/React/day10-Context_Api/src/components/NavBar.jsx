import React, { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const NavBar = () => {
  const { setOpenCart } = useContext(MyShop);
  return (
    <div className="nav flex align-center p-4 justify-between bg-[lightseagreen] font-bold text-white-800 fixed top-0 right-0 left-0 z-99 border-y border-yellow-600">
      <div>Logo</div>
      <div className="flex align-center justify-between gap-20">
        <p
          className="cursor-pointer"
          onClick={() => {
            setOpenCart(false);
          }}
        >
          Home
        </p>
        <p
          className="cursor-pointer"
          onClick={() => {
            setOpenCart(true);
          }}
        >
          Cart
        </p>
      </div>
      <div>
        <button>Login</button>
      </div>
    </div>
  );
};

export default NavBar;
