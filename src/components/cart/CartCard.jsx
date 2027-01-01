import React from "react";
import Button from "../common/Button";

const CartCard = ({
  cartItems,
  handleIncriseCartItemQuantity,
  handleDicriseCartItemQuantity,
  removeItemFromCart,
}) => {
  return (
    <div className="flex flex-col gap-4">
      {cartItems?.map((item) => (
        <>
          <div className="group flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#121215]/90 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-300 hover:border-[#c8ff00]/45 hover:bg-[#16161a] hover:shadow-[0_18px_48px_-16px_rgba(200,255,0,0.18)] sm:flex-row sm:items-center sm:p-5">
            <img
              src={item.image}
              alt={item.name}
              className="h-44 w-full shrink-0 rounded-xl border border-white/10 bg-zinc-900 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-28 sm:w-36"
            />

            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h4 className="font-display text-lg leading-snug font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#c8ff00] sm:text-xl">
                {item.name}
              </h4>
              <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
              <span className="mt-1 w-fit rounded-full border border-[#c8ff00]/25 bg-[#c8ff00]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#c8ff00] uppercase">
                {item.category}
              </span>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 border-t border-white/10 pt-4 sm:w-auto sm:min-w-44 sm:items-end sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
              <p className="font-mono text-xl font-bold tracking-tight text-zinc-100 tabular-nums">
                ₹{item.totalPrice}
              </p>
              <div className="flex items-center gap-2 self-start rounded-xl border border-white/10 bg-[#0a0a0b]/80 p-1 sm:self-end [&_button]:flex [&_button]:h-8 [&_button]:w-8 [&_button]:items-center [&_button]:justify-center [&_button]:rounded-lg [&_button]:p-0 [&_button]:font-mono [&_button]:text-base">
                <Button
                  onclick={() => handleDicriseCartItemQuantity(item)}
                  btnTxt={"-"}
                />
                <span className="min-w-8 text-center font-mono text-sm font-bold text-white tabular-nums">
                  {item.quantity}
                </span>
                <Button
                  onclick={() => handleIncriseCartItemQuantity(item)}
                  btnTxt={"+"}
                />
              </div>
              <div className="w-full sm:w-auto [&_button]:rounded-lg [&_button]:border [&_button]:border-white/10 [&_button]:bg-white/[0.03] [&_button]:px-4 [&_button]:py-2 [&_button]:font-mono [&_button]:text-[11px] [&_button]:font-medium [&_button]:tracking-wider [&_button]:text-zinc-400 [&_button]:uppercase [&_button]:hover:border-red-500/40 [&_button]:hover:bg-red-500/10 [&_button]:hover:text-red-400 [&_button]:hover:shadow-none">
                <Button
                  onclick={() => removeItemFromCart(item)}
                  btnTxt={"Remove Item"}
                />
              </div>
            </div>
          </div>
        </>
      ))}
    </div>
  );
};

export default CartCard;
