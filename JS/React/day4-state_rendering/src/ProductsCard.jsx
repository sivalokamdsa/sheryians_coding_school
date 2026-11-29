import React from "react";

const ProductsCard = ({ product, del }) => {
  return (
    <div className="p-2 border-2 h-fit flex flex-col gap-2 rounded-lg border-[purple] items-center">
      <img
        className="h-40 w-40 text-center"
        src={product.image}
        alt="Product-image"
      />
      <div>
        <h2 title={product.title} className="text-xl">
          {product.title.substring(0, 20)}...
        </h2>
        <p className="font-semibold text-sm">{product.category}</p>
        <p className="text-[green] font-semibold">${product.price}</p>
      </div>
      <button
        className="bg-red-500 rounded text-xl p-4 text-white font-[24px] w-full"
        onClick={() => del(product.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default ProductsCard;
