import { useLocation } from "react-router-dom";
import { Building2, ChevronRight, Menu, Moon, Sun, LogOut } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useEnvelope } from "../../context/EnvelopeContext";
import { useAuth } from "../../context/AuthContext";
import { navItems } from "./Sidebar";

export default function Header({ setMobileMenu }) {
  const { darkMode, toggleTheme } = useTheme();
  const { sender } = useEnvelope();
  const { logout } = useAuth();
  const location = useLocation();

  const currentNav =
    navItems.find((item) => location.pathname.startsWith(item.path)) ||
    navItems[0];

  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-orange-100 bg-orange-50 px-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center gap-3">
        <button className="lg:hidden" onClick={() => setMobileMenu(true)}>
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-orange-800 dark:text-orange-400">Print</span>
          <ChevronRight size={15} />
          <strong>{currentNav.label}</strong>
        </div>
      </div>

      <div className="flex items-center gap-3 text-sm">
        <button
          onClick={toggleTheme}
          title="Toggle Theme"
          className="rounded-lg border border-gray-200 bg-white p-1.5 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <span className="hidden sm:inline">{sender.name}</span>
        <div className="rounded-full border border-gray-200 bg-white p-1.5 dark:border-gray-700 dark:bg-gray-800">
          <Building2 size={16} />
        </div>

        <button
          onClick={logout}
          title="Logout"
          className="rounded-lg p-1.5 text-gray-500 hover:text-red-600"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}