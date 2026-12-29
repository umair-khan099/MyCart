import React from "react";
import Button from "./common/Button";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0b]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 select-none">
          <span className="h-2.5 w-2.5 rounded-full bg-[#c8ff00] shadow-[0_0_12px_rgba(200,255,0,0.85)]" />
          <Link
            to="/"
            className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            MyCart<span className="text-[#c8ff00]">.com</span>
          </Link>
          <span className="hidden rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-widest text-zinc-400 uppercase sm:inline-flex">
            drop 01
          </span>
        </div>

        <div className="shrink-0">
          <Link to="/cart">
            <Button btnTxt={"Cart"} />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
