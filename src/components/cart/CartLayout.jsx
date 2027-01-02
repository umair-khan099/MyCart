import React from "react";
import Button from "../common/Button";
import CartCard from "./CartCard";
import CartInvoice from "./CartInvoice";

const CartLayout = ({
  cartItems,
  handleIncriseCartItemQuantity,
  handleDicriseCartItemQuantity,
  removeItemFromCart,
}) => {
  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-6 pb-10">
      <div className="flex items-center gap-3 border-b border-white/10 pb-5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#c8ff00] shadow-[0_0_12px_rgba(200,255,0,0.85)]" />
        <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Your <span className="text-[#c8ff00]">Cart</span>
        </h1>
        <span className="ml-auto rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium tracking-widest text-zinc-400 uppercase">
          bag overview
        </span>
      </div>

      <CartCard
        cartItems={cartItems}
        handleIncriseCartItemQuantity={handleIncriseCartItemQuantity}
        handleDicriseCartItemQuantity={handleDicriseCartItemQuantity}
        removeItemFromCart={removeItemFromCart}
      />
      <CartInvoice cartItems={cartItems} />
    </section>
  );
};

export default CartLayout;
