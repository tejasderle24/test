import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import AddressModal from "../AddressModal";

export default function DashboardLayout() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-100">
      <Sidebar mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} />

      <main className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden">
        <Header setMobileMenu={setMobileMenu} />

        <Outlet />

        <footer className="flex h-9 shrink-0 items-center justify-between border-t border-gray-200 bg-white px-4 text-xs text-gray-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-yellow-500" />
            Data saved on this computer
          </span>
          <span>Lifetime license &nbsp; Version 1.0</span>
        </footer>
      </main>

      <AddressModal />
    </div>
  );
}