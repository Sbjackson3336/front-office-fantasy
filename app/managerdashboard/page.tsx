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

import PageTransition from "@/components/PageTransition";
import Image from "next/image";

export default function ManagerDashboard() {
  const standings = [
    { team: "The World Breaker", record: "9-1", pointsFor: 1560, pointsAgainst: 1205 },
    { team: "Gridiron Gurus", record: "8-2", pointsFor: 1420, pointsAgainst: 1280 },
    { team: "Pigskin Pros", record: "7-3", pointsFor: 1385, pointsAgainst: 1310 },
    { team: "Touchdown Titans", record: "6-4", pointsFor: 1300, pointsAgainst: 1275 },
    { team: "Sunday Savages", record: "5-5", pointsFor: 1260, pointsAgainst: 1285 },
    { team: "Goal Line Gang", record: "4-6", pointsFor: 1190, pointsAgainst: 1310 },
    { team: "Fantasy Phantoms", record: "3-7", pointsFor: 1105, pointsAgainst: 1380 },
    { team: "Red Zone Rebels", record: "2-8", pointsFor: 950, pointsAgainst: 1425 },
  ];

  const tradeProposals = [
    { from: "Pigskin Pros", player: "Patrick Mahomes (QB)", status: "Pending" },
    { from: "Touchdown Titans", player: "Justin Jefferson (WR)", status: "Pending" },
  ];

  const recentActivity = [
    { type: "Trade", detail: "Gridiron Gurus traded Josh Allen to Pigskin Pros" },
    { type: "Contract", detail: "Touchdown Titans re-signed Christian McCaffrey (3 yrs)" },
    { type: "Waiver", detail: "Pigskin Pros claimed Travis Kelce off waivers" },
  ];

  return (
    <PageTransition>
      <main className="min-h-screen bg-gradient-to-b from-[#0d1422] via-[#1b2b3f] to-[#24384d] text-gray-100 p-8 pt-12">
        {/* League Header */}
        <div className="mb-10 text-left">
          <h1 className="text-5xl font-extrabold text-blue-400 mb-2">Jackson Conflict</h1>
          <p className="text-2xl font-semibold text-gray-300">League Dashboard</p>
        </div>

      {/* Grid layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left column */}
        <div className="space-y-8 xl:col-span-2">
          {/* Standings Widget */}
          <section className="bg-[#1a2634] rounded-lg shadow-lg p-6 border border-gray-700 hover:border-blue-500 transition-all">
            <h2 className="text-2xl font-semibold mb-4 text-blue-300">Standings</h2>

            {/* Headers */}
            <div className="grid grid-cols-4 font-semibold text-gray-300 border-b border-gray-600 pb-2 mb-2 text-sm uppercase tracking-wide">
              <span>Team</span>
              <span className="text-center">Record</span>
              <span className="text-center">Points For</span>
              <span className="text-center">Points Against</span>
            </div>

            {/* Scrollable standings */}
            <div className="max-h-96 overflow-y-auto pr-1 space-y-2">
              {standings.map((team, index) => (
                <div
                  key={index}
                  className="grid grid-cols-4 items-center bg-[#24384d] rounded-md px-4 py-3 hover:bg-[#2d4964] transition"
                >
                  <div className="flex items-center space-x-2">
                    {team.icon ? (
                      <Image
                        src={team.icon}
                        alt={team.team}
                        width={24}
                        height={24}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center text-xs font-bold">
                        {team.team.charAt(0)}
                      </div>
                    )}
                    <span className="font-medium">{team.team}</span>
                  </div>
                  <span className="text-center">{team.record}</span>
                  <span className="text-center text-gray-400">{team.pointsFor}</span>
                  <span className="text-center text-gray-400">{team.pointsAgainst}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Active Trade Proposals */}
          <section className="bg-[#1a2634] rounded-lg shadow-lg p-6 border border-gray-700 hover:border-blue-500 transition-all">
            <h2 className="text-2xl font-semibold mb-4 text-blue-300">Active Trade Proposals</h2>
            {tradeProposals.length === 0 ? (
              <p className="text-gray-400 italic">No active trades</p>
            ) : (
              <ul className="space-y-3">
                {tradeProposals.map((trade, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-[#24384d] rounded-md px-4 py-3 hover:bg-[#2d4964] transition"
                  >
                    <div>
                      <p className="font-medium">{trade.from}</p>
                      <p className="text-sm text-gray-400">{trade.player}</p>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1 rounded-md transition">
                      View
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-8">
          {/* Cap Summary */}
          <section className="bg-[#1a2634] rounded-lg shadow-lg p-6 border border-gray-700 hover:border-blue-500 transition-all">
            <h2 className="text-2xl font-semibold mb-4 text-blue-300">Current Cap Summary</h2>
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 mb-4">
                <svg className="w-full h-full">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    stroke="#2d4964"
                    strokeWidth="10"
                    fill="none"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    stroke="#3b82f6"
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray="256"
                    strokeDashoffset="0"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold">
                  70%
                </span>
              </div>
              <div className="text-center">
                <p>
                  Used Cap: <span className="text-blue-400 font-semibold">7 Seasons</span>
                </p>
                <p>
                  Unused Cap: <span className="text-green-400 font-semibold">3 Seasons</span>
                </p>
              </div>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="bg-[#1a2634] rounded-lg shadow-lg p-6 border border-gray-700 hover:border-blue-500 transition-all">
            <h2 className="text-2xl font-semibold mb-4 text-blue-300">Recent Activity</h2>
            <ul className="space-y-3">
              {recentActivity.map((item, index) => (
                <li
                  key={index}
                  className="bg-[#24384d] rounded-md px-4 py-3 hover:bg-[#2d4964] transition"
                >
                  <p className="font-medium text-blue-400">{item.type}</p>
                  <p className="text-sm text-gray-300">{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  </PageTransition>
  );
}
