// free signals: https://194-242-56-10.sslip.io/m/gh
import React from "react";
import Navbar from "./components/Navbar";
import StatCards from "./components/StatCards";
import CryptoTable from "./components/CryptoTable";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-2">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-100">
            Market Overview
          </h2>
          <p className="text-sm text-slate-400">
            Track real-time cryptocurrency prices, volume, and market
            statistics.
          </p>
        </div>
        <StatCards />
        <CryptoTable />
      </main>
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        PulseDashboard &copy; 2026 — Built with React & Tailwind CSS
      </footer>
    </div>
  );
}
