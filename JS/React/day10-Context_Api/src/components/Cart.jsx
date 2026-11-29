import React, { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const Cart = ({ onIncrease, onDecrease, onRemove }) => {
  const { cartItems } = useContext(MyShop);
  const totalItems = cartItems.reduce(
    (sum, item) => sum + (item.quantity ?? 1),
    0,
  );
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1),
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-2 text-gray-700">
        <p className="text-3xl">🛒</p>
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
        <p className="text-base font-normal">
          Add some products to see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 text-gray-800">
      <h2 className="text-3xl font-bold mb-6">Shopping Cart ({totalItems})</h2>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart items */}
        <div className="flex-1 flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white rounded-lg shadow p-4"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-24 h-24 object-contain shrink-0"
              />

              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-sm font-normal text-gray-500 capitalize">
                  {item.category}
                </p>
                <p className="text-lg font-bold mt-1">
                  ${item.price.toFixed(2)}
                </p>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-2 text-base">
                <button
                  onClick={() => onDecrease?.(item.id)}
                  disabled={(item.quantity ?? 1) <= 1}
                  className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  −
                </button>
                <span className="w-6 text-center">{item.quantity ?? 1}</span>
                <button
                  onClick={() => onIncrease?.(item.id)}
                  className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              {/* Line total + remove */}
              <div className="flex flex-col items-end gap-2 w-24">
                <p className="text-base font-semibold">
                  ${(item.price * (item.quantity ?? 1)).toFixed(2)}
                </p>
                <button
                  onClick={() => onRemove?.(item.id)}
                  className="text-sm font-normal text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <aside className="lg:w-80 h-fit bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>
          <div className="flex justify-between text-base font-normal mb-2">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t pt-3 mt-3">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="w-full mt-5 py-2 rounded bg-[purple] text-white text-base hover:opacity-90">
            Checkout
          </button>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
