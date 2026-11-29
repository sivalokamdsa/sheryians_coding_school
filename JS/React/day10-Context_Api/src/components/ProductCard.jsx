import { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

export default function ProductCard({ product }) {
  const { title, price, category, description, image, rating } = product;
  const stars = Math.round(rating.rate);
  const { setCartItems } = useContext(MyShop);

  return (
    <article className="flex w-full max-w-xs flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-56 items-center justify-center bg-gray-50 p-6">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
          {category}
        </span>

        <h3 className="line-clamp-2 text-base font-semibold text-gray-900">
          {title.trim()}
        </h3>

        <p className="line-clamp-2 text-sm text-gray-500">{description}</p>

        <div className="flex items-center gap-1 text-sm">
          <span
            className="text-amber-400"
            aria-label={`${rating.rate} out of 5 stars`}
          >
            {"★".repeat(stars)}
            <span className="text-gray-300">{"★".repeat(5 - stars)}</span>
          </span>
          <span className="text-gray-400">({rating.count})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xl font-bold text-gray-900">
            ${price.toFixed(2)}
          </span>
          <button
            onClick={() => {
              setCartItems((prev) => [...prev, product]);
            }}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
