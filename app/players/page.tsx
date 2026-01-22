/**
 * © 2026 Seth Jackson. All rights reserved.
 *
 * This code and its associated assets constitute proprietary intellectual property
 * owned by Seth Jackson. Unauthorized reproduction, distribution, or use of this
 * software or its design concepts is strictly prohibited.
 *
 * For permissions or licensing inquiries, contact: [seth.jackson734@gmail.com]
 */

"use client";

import { useState } from "react";
import { ChevronDownIcon, StarIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

export default function PlayersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [positionFilter, setPositionFilter] = useState("ALL");
  const [availability, setAvailability] = useState("Available");
  const [nflTeam, setNflTeam] = useState("All Teams");
  const [watchlist, setWatchlist] = useState("All");
  const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: "asc" | "desc" | null }>({ key: null, direction: null });

  const positionTabs = ["ALL", "QB", "RB", "WR", "TE", "FLEX", "D/ST", "K"];
  const availabilityOptions = [
    "Available",
    "On Waivers",
    "Free Agent",
    "Waived Players",
    "Released Players",
    "Cut Players",
    "On Roster - Contracted",
    "On Roster - Uncontracted",
  ];
  const nflTeams = [
    "All Teams",
    "ARI","ATL","BAL","BUF","CAR","CHI","CIN","CLE","DAL","DEN","DET","GB","HOU","IND","JAX","KC",
    "LV","LAC","LAR","MIA","MIN","NE","NO","NYG","NYJ","PHI","PIT","SF","SEA","TB","TEN","WAS"
  ];
  const watchlistOptions = ["All", "On My Watchlist", "Not on My Watchlist"];

  // === Mock player data ===
  const [mockPlayers, setMockPlayers] = useState([
    {
      id: 1,
      name: "Justin Jefferson",
      team: "MIN",
      position: "WR",
      proj: 19.8,
      opponent: "@ GB",
      time: "Sun 1:00 PM",
      roster: 99,
      rank: 2,
      total: 182.6,
      avg: 18.3,
      trend: "up",
      status: "Available",
      onWatchlist: false,
    },
    {
      id: 2,
      name: "Kenneth Walker III",
      team: "SEA",
      position: "RB",
      proj: 14.2,
      opponent: "vs LAR",
      time: "Sun 4:25 PM",
      roster: 88,
      rank: 10,
      total: 142.1,
      avg: 14.2,
      trend: "down",
      status: "On Waivers",
      onWatchlist: true,
    },
    {
      id: 3,
      name: "Calvin Ridley",
      team: "JAX",
      position: "WR",
      proj: 11.4,
      opponent: "@ HOU",
      time: "Sun 1:00 PM",
      roster: 76,
      rank: 27,
      total: 102.3,
      avg: 10.2,
      trend: "flat",
      status: "Available",
      onWatchlist: false,
    },
  ]);

  // === Toggle Watchlist Status ===
  const toggleWatchlist = (id: number) => {
    setMockPlayers((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, onWatchlist: !p.onWatchlist } : p
      )
    );
  };

  // === Sorting Logic ===
  const handleSort = (key: string) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        if (prev.direction === "asc") return { key, direction: "desc" };
        if (prev.direction === "desc") return { key: null, direction: null };
      }
      return { key, direction: "asc" };
    });
  };

  const sortedPlayers = [...mockPlayers].sort((a, b) => {
    if (!sortConfig.key || !sortConfig.direction) return 0;
    const key = sortConfig.key as keyof typeof a;
    const direction = sortConfig.direction === "asc" ? 1 : -1;
    return a[key] > b[key] ? direction : a[key] < b[key] ? -direction : 0;
  });

 // === Unified Filtering Logic ===
const filteredPlayers = sortedPlayers.filter((p) => {
  // --- Search Filter ---
  const matchesSearch =
    searchQuery.trim() === "" ||
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.position.toLowerCase().includes(searchQuery.toLowerCase());

  // --- Position Filter ---
  const matchesPosition =
    positionFilter === "ALL"
      ? true
      : positionFilter === "FLEX"
      ? ["RB", "WR", "TE"].includes(p.position)
      : p.position === positionFilter;

  // --- Availability Filter ---
  let matchesAvailability = true;
  if (availability === "Available") {
    matchesAvailability =
      p.status !== "On Roster - Contracted" &&
      p.status !== "On Roster - Uncontracted";
  } else if (availability !== "All") {
    matchesAvailability = p.status === availability;
  }

  // --- NFL Team Filter ---
  const matchesTeam = nflTeam === "All Teams" || p.team === nflTeam;

  // --- Watchlist Filter ---
  const matchesWatchlist =
    watchlist === "All"
      ? true
      : watchlist === "On My Watchlist"
      ? p.onWatchlist
      : !p.onWatchlist;

  // --- Final Combine ---
  return (
    matchesSearch &&
    matchesPosition &&
    matchesAvailability &&
    matchesTeam &&
    matchesWatchlist
  );
});


  const sortIndicator = (key: string) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0d1422] via-[#1b2b3f] to-[#24384d] text-gray-100 p-8 pt-12">
      {/* === Header Section === */}
      <div className="bg-[#162436] p-6 rounded-lg mb-8">
        <div className="flex flex-col space-y-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Free Agents</h1>
            <p className="text-gray-400 text-lg">Jackson Conflict</p>
          </div>

          {/* Search + Position Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full md:w-auto flex-1">
              <input
                type="text"
                placeholder="Search player..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#0f1b2c] text-white rounded-md px-4 py-2 w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-center md:justify-end">
              {positionTabs.map((pos) => (
                <button
                  key={pos}
                  onClick={() => setPositionFilter(pos)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                    positionFilter === pos
                      ? "bg-blue-600 text-white"
                      : "bg-[#1e2e45] text-gray-300 hover:bg-[#2a3d59]"
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          {/* Dropdown Filters */}
          <div className="flex flex-wrap gap-4 mt-2">
            <Dropdown
              label="Availability"
              value={availability}
              options={availabilityOptions}
              setValue={setAvailability}
            />
            <Dropdown
              label="NFL Team"
              value={nflTeam}
              options={nflTeams}
              setValue={setNflTeam}
            />
            <Dropdown
              label="My Watchlist"
              value={watchlist}
              options={watchlistOptions}
              setValue={setWatchlist}
            />
          </div>
        </div>
      </div>

      {/* === Player Table Section === */}
      <div className="bg-[#162436] rounded-lg p-6 overflow-x-auto">
        <table className="min-w-full text-left border-separate border-spacing-y-2">
          <thead>
            <tr className="text-gray-400 text-sm">
              <th className="px-3 py-2">Player</th>
              <th className="px-3 py-2">Action</th>
              <th className="px-3 py-2 cursor-pointer" onClick={() => handleSort("proj")}>
                Proj {sortIndicator("proj")}
              </th>
              <th className="px-3 py-2">Opponent</th>
              <th className="px-3 py-2">Game Time</th>
              <th className="px-3 py-2 cursor-pointer" onClick={() => handleSort("roster")}>
                Roster% {sortIndicator("roster")}
              </th>
              <th className="px-3 py-2 cursor-pointer" onClick={() => handleSort("rank")}>
                Pos Rank {sortIndicator("rank")}
              </th>
              <th className="px-3 py-2 cursor-pointer" onClick={() => handleSort("total")}>
                Total Fpts {sortIndicator("total")}
              </th>
              <th className="px-3 py-2 cursor-pointer" onClick={() => handleSort("avg")}>
                AVG {sortIndicator("avg")}
              </th>
              <th className="px-3 py-2">Trend</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {filteredPlayers.map((p) => (
              <tr key={p.id} className="bg-[#1b2b3f] hover:bg-[#223852] transition rounded-lg">
                <td className="px-3 py-3 flex items-center gap-3">
                  <Image
                    src={`/avatars/${p.name.split(" ")[0].toLowerCase()}.png`}
                    alt={p.name}
                    width={32}
                    height={32}
                    className="rounded-full bg-gray-700"
                  />
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-white">{p.name}</p>
                      <StarIcon
                        onClick={() => toggleWatchlist(p.id)}
                        className={`w-5 h-5 cursor-pointer transition ${
                          p.onWatchlist
                            ? "text-yellow-400 hover:text-yellow-300"
                            : "text-gray-500 hover:text-yellow-400"
                        }`}
                      />
                    </div>
                    <p className="text-gray-400 text-xs">
                      {p.team} | {p.position}
                    </p>
                  </div>
                </td>

                <td className="px-3 py-3">
                  {p.status === "Available" ? (
                    <button className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded-md text-xs font-medium">
                      Add Player
                    </button>
                  ) : (
                    <button className="bg-yellow-600 hover:bg-yellow-500 text-white px-3 py-1 rounded-md text-xs font-medium">
                      Place Claim
                    </button>
                  )}
                </td>

                <td className="px-3 py-3 text-gray-200">{p.proj}</td>
                <td className="px-3 py-3 text-gray-200">{p.opponent}</td>
                <td className="px-3 py-3 text-gray-200">{p.time}</td>
                <td className="px-3 py-3 text-gray-200">{p.roster}%</td>
                <td className="px-3 py-3 text-gray-200">{p.rank}</td>
                <td className="px-3 py-3 text-gray-200">{p.total}</td>
                <td className="px-3 py-3 text-gray-200">{p.avg}</td>

                <td className="px-3 py-3">
                  {p.trend === "up" && <span className="text-green-400 text-lg">↑</span>}
                  {p.trend === "down" && <span className="text-red-400 text-lg">↓</span>}
                  {p.trend === "flat" && <span className="text-gray-400 text-lg">–</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

// === Reusable Dropdown Component ===
function Dropdown({ label, value, options, setValue }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="bg-[#1e2e45] hover:bg-[#2a3d59] text-gray-200 px-3 py-2 rounded-md flex items-center gap-2 text-sm font-medium"
      >
        {label}: <span className="text-white">{value}</span>
        <ChevronDownIcon className="w-4 h-4 text-gray-400" />
      </button>
      {open && (
        <div className="absolute mt-2 bg-[#1e2e45] rounded-md shadow-lg z-10 max-h-48 overflow-y-auto w-48">
          {options.map((option) => (
            <div
              key={option}
              onClick={() => {
                setValue(option);
                setOpen(false);
              }}
              className={`px-3 py-2 cursor-pointer text-sm hover:bg-[#2f4768] ${
                value === option ? "text-blue-400" : "text-gray-200"
              }`}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}