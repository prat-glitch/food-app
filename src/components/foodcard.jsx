import React, { useState } from "react";

/**
 * Tailwind-only FoodCard Component
 * Supports:
 *  - Like/Unlike toggle
 *  - Rating
 *  - Tags
 *  - Price + Add to Cart
 */

export default function FoodCard({
  image,
  title,
  subtitle,
  rating = 0,
  tags = [],
  price,
  onAddToCart,
}) {
  // ❤️ Local state for favorite toggle
  const [isFav, setIsFav] = useState(false);

  const onFav = () => {
    setIsFav(!isFav);
  };

  return (
    <article
      className="flex flex-col h-full min-h-[360px] bg-gradient-to-b from-gray-50 to-white rounded-lg shadow-sm hover:shadow-2xl hover:-translate-y-2 transform transition"
      aria-label={title}
    >
      {/* Image area */}
      <div className="relative w-full h-44 sm:h-48 overflow-hidden rounded-t-lg">
        <img src={image} alt={title} className="w-full h-full object-cover" />

        {/* ❤️ Favorite button */}
        <button
          type="button"
          onClick={onFav}
          className={`absolute right-3 top-3 inline-grid place-items-center w-9 h-9 rounded-full bg-white/90 shadow transition-colors ${
            isFav ? "text-red-500" : "text-slate-700"
          }`}
          title={isFav ? "Remove from favourites" : "Add to favourites"}
        >
          {isFav ? "❤️" : "🤍"}
        </button>

        {/* Price Tag */}
        {price && (
          <div className="absolute left-3 top-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
            {price}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          {subtitle && (
            <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
          )}
        </div>

        {/* Rating + tags */}
        <div className="mt-3 flex items-center justify-between gap-3">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900">
              {rating?.toFixed ? rating.toFixed(1) : rating}
            </span>
            <div
              className="flex items-center space-x-0.5 text-yellow-400"
              aria-hidden="true"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    i < Math.round(rating)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }
                  style={{ fontSize: 14, lineHeight: 1 }}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="flex gap-2">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-slate-100 text-slate-800 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
        <div className="text-slate-900 font-semibold">{price}</div>

        <button
          type="button"
          onClick={() => {
            if (typeof onAddToCart === "function") onAddToCart();
          }}
          disabled={typeof onAddToCart !== "function"}
          className="inline-flex items-center gap-2 px-3 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 disabled:opacity-60 transition"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
