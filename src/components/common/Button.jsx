import React from "react";

const Button = ({ btnTxt, handleAddToCart }) => {
  return (
    <button
      onClick={handleAddToCart}
      className="w-full cursor-pointer rounded-xl bg-[#c8ff00] px-5 py-2.5 font-display text-sm font-bold tracking-tight whitespace-nowrap text-[#0a0a0b] transition-all duration-200 hover:bg-[#d8ff4d] hover:shadow-[0_0_24px_rgba(200,255,0,0.35)] active:scale-[0.97]"
    >
      {btnTxt}
    </button>
  );
};

export default Button;
