import React from "react";
import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900/60 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-400 text-xs">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>PixelForge &copy; {new Date().getFullYear()} — High Performance Image Processing</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <span>Engineered with Node.js, Sharp, React &amp; TailwindCSS</span>
        </div>
      </div>
    </footer>
  );
}
