import { Children, createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const MyShop = createContext();

export const MyShopContextProvider = ({ children }) => {
  const [openCart, setOpenCart] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  return (
    <MyShop.Provider value={{ openCart, setOpenCart, cartItems, setCartItems }}>
      {children}
    </MyShop.Provider>
  );
};
