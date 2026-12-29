import React from "react";

const Input = ({
  type,
  placeholder,
  value,
  handleSearch,
  searchedItemName,
}) => {
  return (
    <input
      onChange={(e) => handleSearch(e.target.value)}
      type={type}
      placeholder={placeholder}
      value={searchedItemName}
      className="w-full rounded-xl border border-white/10 bg-[#0a0a0b]/80 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 transition-all duration-200 outline-none hover:border-white/20 focus:border-[#c8ff00] focus:bg-[#0a0a0b] focus:ring-2 focus:ring-[#c8ff00]/20"
    />
  );
};

export default Input;
