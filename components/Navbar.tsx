"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isLeagueOpen, setIsLeagueOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between
                 bg-gradient-to-r from-[#0d1422] via-[#1a2634] to-[#24384d]
                 shadow-lg border-b border-gray-800 h-16 px-6"
    >
      {/* Left section - Logo (integrated into nav) */}
      <div className="flex items-center h-full bg-[#0d1422] px-4">
        <Link href="/">
          <Image
            src="/logo.png"
            alt="Front Office Fantasy Logo"
            width={120}
            height={120}
            className="h-16 w-auto object-contain cursor-pointer hover:scale-105 transition-transform"
          />
        </Link>
      </div>

      {/* Center-left navigation links */}
      <div className="flex items-center space-x-8 ml-6 relative">
        {[
          { name: "Home", path: "/managerdashboard" },
          { name: "My Team", path: "/my-team" },
          { name: "Matchup", path: "/matchup" },
          { name: "Players", path: "/players" },
          { name: "Trades", path: "/trades" },
        ].map(({ name, path }) => (
          <Link
            key={name}
            href={path}
            className="text-gray-200 font-medium hover:text-white transition-all duration-200
                       hover:scale-105 hover:font-semibold border-b-2 border-transparent
                       hover:border-blue-400"
          >
            {name}
          </Link>
        ))}

        {/* League Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setIsLeagueOpen(true)}
          onMouseLeave={() => setIsLeagueOpen(false)}
        >
          <button
            className="text-gray-200 font-medium hover:text-white transition-all duration-200
                       hover:scale-105 hover:font-semibold border-b-2 border-transparent
                       hover:border-blue-400 focus:outline-none"
          >
            League ▾
          </button>

          {/* Dropdown Menu */}
          <div
            className={`absolute left-0 mt-2 bg-[#1a2634] border border-gray-700 
                        rounded-md shadow-lg w-48 transition-all duration-300 ease-in-out
                        transform origin-top ${
                          isLeagueOpen
                            ? "opacity-100 scale-y-100 visible"
                            : "opacity-0 scale-y-75 invisible"
                        }`}
          >
            {[
              { name: "Settings", path: "/league/settings" },
              { name: "Members", path: "/league/members" },
              { name: "Opposing Teams", path: "/league/opposing-teams" },
              { name: "League History", path: "/league/history" },
              { name: "Scoring", path: "/league/scoring" },
              { name: "About", path: "/league/about" },
              { name: "Draft Recap", path: "/league/draft-recap" },
            ].map(({ name, path }) => (
              <Link
                key={name}
                href={path}
                className="block px-4 py-2 text-gray-300 hover:bg-[#24384d] hover:text-white 
                           transition-all duration-150"
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Right side buttons */}
      <div className="flex items-center space-x-4 mr-6">
        <button className="px-4 py-2 rounded-md bg-[#1c2b3a] text-gray-200 hover:bg-[#2b3b4e] transition-all">
          Join League
        </button>
        <button className="px-4 py-2 rounded-md border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white transition-all">
          Log In
        </button>
      </div>
    </nav>
  );
}