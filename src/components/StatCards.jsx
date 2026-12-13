// free signals: https://194-242-56-10.sslip.io/m/gh
import React from "react";
import { MARKET_STATS } from "../data/mockCrypto";
import { Globe, BarChart2, Coins, Briefcase } from "lucide-react";

export default function StatCards() {
  const stats = [
    {
      label: "Total Market Cap",
      value: MARKET_STATS.totalMarketCap,
      change: MARKET_STATS.marketCapChange,
      isPositive: true,
      icon: Globe,
    },
    {
      label: "24h Trading Volume",
      value: MARKET_STATS.volume24h,
      change: "+5.1%",
      isPositive: true,
      icon: BarChart2,
    },
    {
      label: "BTC Dominance",
      value: MARKET_STATS.btcDominance,
      change: "-0.4%",
      isPositive: false,
      icon: Coins,
    },
    {
      label: "Tracked Assets",
      value: MARKET_STATS.activeAssets,
      change: "Stable",
      isPositive: true,
      icon: Briefcase,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
      {stats.map((stat, idx) => {
        const IconComponent = stat.icon;
        return (
          <div
            key={idx}
            className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition-all shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-slate-800/60 rounded-xl text-cyan-400">
                <IconComponent className="w-5 h-5" />
              </div>
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-md ${stat.isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}
              >
                {stat.change}
              </span>
            </div>
            <p className="text-sm font-medium text-slate-400">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-100 mt-1 tracking-tight">
              {stat.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
