import React from "react";
import Button from "../common/Button";

const ProductCard = ({
  name,
  discription,
  category,
  price,
  image,
  handleAddToCart,
  product,
}) => {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121215]/90 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c8ff00]/50 hover:bg-[#16161a] hover:shadow-[0_18px_45px_-16px_rgba(200,255,0,0.22)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-black/20" />
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0a0a0b]/70 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#c8ff00] uppercase backdrop-blur-md">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <h4 className="font-display text-lg leading-snug font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#c8ff00]">
          {name}
        </h4>
        <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {discription}
        </p>
        <div className="mt-auto flex items-baseline justify-between border-t border-white/5 pt-4">
          <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
            Price
          </span>
          <span className="font-mono text-base font-bold tracking-tight text-zinc-100 tabular-nums">
            ₹{price}
          </span>
        </div>
      </div>

      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
        <Button
          handleAddToCart={() => handleAddToCart(product)}
          btnTxt={"Add to Cart"}
        />
      </div>
    </article>
  );
};

export default ProductCard;
