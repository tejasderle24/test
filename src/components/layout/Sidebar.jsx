import { NavLink } from "react-router-dom";
import {
  Mail,
  Printer,
  List,
  Building2,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react";

export const navItems = [
  { path: "/dashboard/print", label: "Print Envelope / Label", icon: Printer },
  { path: "/dashboard/addresses", label: "Address List", icon: List },
  { path: "/dashboard/profile", label: "My Details", icon: Building2 },
  { path: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ mobileMenu, setMobileMenu }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col bg-black text-white transition-transform lg:static lg:translate-x-0 ${
        mobileMenu ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-14 items-center gap-3 border-b border-gray-800 px-5">
        <div className="rounded-lg bg-orange-600 p-2">
          <Mail size={19} />
        </div>
        <span className="font-bold">Envelope Print</span>
        <button
          className="ml-auto lg:hidden"
          onClick={() => setMobileMenu(false)}
        >
          <X size={20} />
        </button>
      </div>

      <p className="px-5 pb-3 pt-7 text-xs text-gray-500">MENU</p>

      <nav className="space-y-1 px-3">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setMobileMenu(false)}
            className={({ isActive }) =>
              `flex h-11 w-full items-center gap-3 rounded-lg px-4 text-left text-sm transition-colors ${
                isActive
                  ? "bg-orange-950 font-semibold text-white"
                  : "text-gray-300 hover:bg-gray-900"
              }`
            }
          >
            <Icon size={19} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-gray-800 p-5">
        <div className="flex items-center justify-center gap-2 rounded-lg border border-green-900 bg-green-950/50 py-3 text-sm font-semibold text-green-400">
          <ShieldCheck size={16} />
          Lifetime license
        </div>
      </div>
    </aside>
  );
}