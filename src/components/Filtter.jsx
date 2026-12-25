import React from "react";
import products from "../Data/Products";
import Input from "./common/Input";

const Filtter = () => {
  let categories = [...new Set(products.map((product) => product.category))];
  console.log(categories);
  return (
    <section className="mb-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#121215]/80 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md md:flex-row md:items-center md:justify-between md:p-5">
      <ul className="flex flex-wrap items-center gap-2">
        {categories.map((categori) => (
          <li className="cursor-pointer list-none rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs font-medium tracking-wide text-zinc-300 uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c8ff00]/70 hover:bg-[#c8ff00] hover:text-[#0a0a0b] hover:shadow-[0_0_20px_rgba(200,255,0,0.28)] active:scale-95">
            {categori}
          </li>
        ))}
      </ul>
      <div className="w-full md:w-72 lg:w-80">
        <Input type={"text"} placeholder={"Search By Product Name"} />
      </div>
    </section>
  );
};

export default Filtter;
