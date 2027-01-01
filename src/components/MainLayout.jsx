import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = ({ cartCount }) => {
  return (
    <div className="min-h-screen pb-20 text-zinc-100">
      <Navbar cartCount={cartCount} />
      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Outlet/>
      </main>
    </div>
  );
};

export default MainLayout;
