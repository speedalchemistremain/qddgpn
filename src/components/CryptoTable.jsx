// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import React, { useState, useEffect } from "react";
import { INITIAL_CRYPTO_DATA } from "../data/mockCrypto";
import { Search, TrendingUp, TrendingDown, ArrowUpDown } from "lucide-react";

export default function CryptoTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [assets, setAssets] = useState(INITIAL_CRYPTO_DATA);
  const [sortKey, setSortKey] = useState("marketCap");
  const [sortOrder, setSortOrder] = useState("desc");
  const [flashingIds, setFlashingIds] = useState({});

  // Simulating Real-time Price Updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random asset to update
      const randomIndex = Math.floor(Math.random() * assets.length);
      const targetAsset = assets[randomIndex];

      // Random price shift between -1.5% and +1.5%
      const percentageChange = (Math.random() * 3 - 1.5) / 100;
      const priceDelta = targetAsset.price * percentageChange;
      const newPrice = Math.max(0.01, targetAsset.price + priceDelta);
      const isUp = priceDelta >= 0;

      // Flash indicator state
      setFlashingIds((prev) => ({
        ...prev,
        [targetAsset.id]: isUp ? "up" : "down",
      }));

      // Clear flash effect after 800ms
      setTimeout(() => {
        setFlashingIds((prev) => {
          const updated = { ...prev };
          delete updated[targetAsset.id];
          return updated;
        });
      }, 800);

      // Update asset array
      setAssets((prevAssets) =>
        prevAssets.map((coin) =>
          coin.id === targetAsset.id
            ? {
                ...coin,
                price: newPrice,
                change24h: Number(
                  (coin.change24h + percentageChange * 10).toFixed(2),
                ),
              }
            : coin,
        ),
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [assets]);

  // Handle Sorting logic
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("desc");
    }
  };

  // Filter & Sort
  const filteredAssets = assets
    .filter(
      (coin) =>
        coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      let aVal = a[sortKey];
      let bVal = b[sortKey];

      if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
      {/* Table Header Controls */}
      <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Market Assets</h2>
          <p className="text-xs text-slate-400">
            Live prices updating automatically every few seconds
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search coin or symbol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
      </div>

      {/* Asset Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/40 text-xs font-semibold text-slate-400 uppercase tracking-wider select-none">
              <th
                className="py-3 px-6 cursor-pointer hover:text-slate-200"
                onClick={() => handleSort("name")}
              >
                <div className="flex items-center space-x-1">
                  <span>Asset</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                className="py-3 px-6 cursor-pointer hover:text-slate-200"
                onClick={() => handleSort("price")}
              >
                <div className="flex items-center space-x-1">
                  <span>Price</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                className="py-3 px-6 cursor-pointer hover:text-slate-200"
                onClick={() => handleSort("change24h")}
              >
                <div className="flex items-center space-x-1">
                  <span>24h Change</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-6">24h Volume</th>
              <th className="py-3 px-6">Market Cap</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-sm">
            {filteredAssets.length > 0 ? (
              filteredAssets.map((coin) => {
                const isPositive = coin.change24h >= 0;
                const flashStatus = flashingIds[coin.id];

                return (
                  <tr
                    key={coin.id}
                    className={`transition-colors duration-500 ${
                      flashStatus === "up"
                        ? "bg-emerald-500/15"
                        : flashStatus === "down"
                          ? "bg-rose-500/15"
                          : "hover:bg-slate-800/30"
                    }`}
                  >
                    <td className="py-4 px-6 flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-cyan-400">
                        {coin.symbol.slice(0, 3)}
                      </div>
                      <div>
                        <span className="font-bold text-slate-100">
                          {coin.name}
                        </span>
                        <span className="ml-2 text-xs font-semibold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                          {coin.symbol}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-200">
                      $
                      {coin.price.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold ${
                          isPositive
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-rose-500/10 text-rose-400"
                        }`}
                      >
                        {isPositive ? (
                          <TrendingUp className="w-3.5 h-3.5" />
                        ) : (
                          <TrendingDown className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isPositive ? "+" : ""}
                          {coin.change24h}%
                        </span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-300">
                      {coin.volume24h}
                    </td>
                    <td className="py-4 px-6 text-slate-300 font-medium">
                      {coin.marketCap}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="5" className="py-8 text-center text-slate-500">
                  No assets found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
