import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, LogOut, User, Image as ImageIcon } from "lucide-react";
import useAuthStore from "../../Store/authStore";
import notify from "../../Utils/notify";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, token, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    notify("success", "Logged out successfully");
    navigate("/auth");
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-all">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tight text-white leading-none">
              PixelForge
            </span>
            <span className="text-[10px] text-indigo-400 font-semibold tracking-wider uppercase mt-0.5">
              Image Processing Service
            </span>
          </div>
        </Link>

        {token && (
          <nav className="flex items-center gap-6">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
            >
              <ImageIcon className="w-4 h-4 text-indigo-400" />
              <span>Dashboard</span>
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-3">
          {token ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs font-medium text-slate-300">
                <User className="w-3.5 h-3.5 text-indigo-400" />
                <span>{user?.username || "Account"}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-md shadow-indigo-600/20"
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
