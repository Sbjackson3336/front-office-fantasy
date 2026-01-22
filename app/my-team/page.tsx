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

import { useState, useEffect, useRef } from "react";
import React from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function MyTeamPage() {
  const pathname = usePathname();

  useEffect(() => {
  if (pathname === "/my-team") {
    // Wait for layout paint, then scroll to top
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 0);
  }
}, [pathname]);
  const [hoveredContract, setHoveredContract] = useState<number | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "Seth Jackson", text: "Let's go team! 💪" },
    { sender: "Mia", text: "Anyone need a WR? I’ve got extras." },
    { sender: "Alex", text: "Playoffs are right around the corner 🔥" },
    { sender: "Seth Jackson", text: "Good luck this week, everyone!" },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const loggedInManager = "Seth Jackson";

  const usedCap = 7;
  const totalCap = 10;
  const availableCap = totalCap - usedCap;

  // === Auto-scroll to newest message ===
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // === Handle Send Message ===
  const handleSend = () => {
    if (chatInput.trim() === "") return;
    setMessages((prev) => [...prev, { sender: loggedInManager, text: chatInput.trim() }]);
    setChatInput("");
  };

  const startingRoster = [
    { name: "Joe Burrow", position: "QB", opponent: "@BAL", time: "Sun 1:00PM", proj: 21.3, contract: true },
    { name: "Christian McCaffrey", position: "RB", opponent: "v.DEN", time: "Sun 4:25PM", proj: 19.8, contract: true },
    { name: "Saquon Barkley", position: "RB", opponent: "@DAL", time: "Sun 4:05PM", proj: 17.5, contract: false },
    { name: "A.J. Brown", position: "WR", opponent: "v.SF", time: "Sun 8:20PM", proj: 15.4, contract: false },
    { name: "Stefon Diggs", position: "WR", opponent: "@NYJ", time: "Mon 8:15PM", proj: 16.1, contract: true },
    { name: "Travis Kelce", position: "TE", opponent: "v.LV", time: "Sun 1:00PM", proj: 14.2, contract: false },
    { name: "Tyreek Hill", position: "FLEX", opponent: "v.ATL", time: "Sun 1:00PM", proj: 18.7, contract: true },
    { name: "Davante Adams", position: "FLEX", opponent: "@KC", time: "Mon 8:15PM", proj: 15.9, contract: false },
    { name: "HOU Defense", position: "D/ST", opponent: "v.TEN", time: "Sun 1:00PM", proj: 9.3, contract: false },
    { name: "Justin Tucker", position: "K", opponent: "v.CIN", time: "Sun 8:20PM", proj: 8.5, contract: false },
  ];

  const benchRoster = [
    { name: "Tua Tagovailoa", position: "QB", opponent: "@BUF", time: "Sun 4:25PM", proj: 17.9 },
    { name: "Tony Pollard", position: "RB", opponent: "v.PHI", time: "Sun 8:20PM", proj: 13.4 },
    { name: "Amari Cooper", position: "WR", opponent: "@CHI", time: "Sun 1:00PM", proj: 12.7 },
    { name: "George Kittle", position: "TE", opponent: "v.LAC", time: "Mon 8:15PM", proj: 10.6 },
    { name: "Jets Defense", position: "D/ST", opponent: "@NE", time: "Sun 1:00PM", proj: 7.8 },
    { name: "Jake Elliott", position: "K", opponent: "v.WAS", time: "Sun 1:00PM", proj: 6.4 },
    { name: "Cooper Kupp", position: "WR", opponent: "IR", time: "-", proj: 0 },
    { name: "Nick Chubb", position: "RB", opponent: "IR", time: "-", proj: 0 },
  ];

  return (
    <div className="min-h-screen bg-[#0d1422] text-gray-200 px-8 py-12">
      {/* ===== TOP GRID SECTION ===== */}
<div className="grid grid-cols-2 gap-6 mb-10 items-stretch">
  {/* ===== LEFT SIDE (Team Info, Cap Summary, Matchup) ===== */}
  <div className="flex flex-col h-full justify-between gap-6">
    {/* Top Row: Team Info + Cap Summary */}
    <div className="flex gap-6">
      {/* Team Info */}
      <div className="w-[60%] bg-[#1a2634] rounded-lg p-4 shadow-lg border border-gray-700">
        <h1 className="text-4xl font-bold">World Breaker</h1>
        <p className="text-blue-400 font-medium">#1 • 9–1</p>
        <p className="text-gray-400">Seth Jackson | LM, Team Owner</p>
      </div>

      {/* Cap Summary */}
      <div className="w-[40%] bg-[#1a2634] rounded-lg p-4 shadow-lg border border-gray-700 flex flex-col items-center justify-center">
        <h2 className="text-md font-semibold mb-2 text-gray-100">Cap Summary</h2>
        <div className="w-20 h-20 mb-2">
          <CircularProgressbar
            value={(usedCap / totalCap) * 100}
            text={`${usedCap}/${totalCap}`}
            styles={buildStyles({
              textColor: hoveredContract ? "#60a5fa" : "#fff",
              pathColor: hoveredContract ? "#60a5fa" : "#3b82f6",
              trailColor: "#1e293b",
            })}
          />
        </div>
        <div className="text-center text-xs">
          <p>Used: {usedCap}</p>
          <p>Available: {availableCap}</p>
          <p>Seasons: {totalCap}</p>
        </div>
      </div>
    </div>

    {/* Current Matchup */}
    <Link
      href="/matchup"
      className="bg-[#1a2634] rounded-lg p-4 shadow-lg border border-gray-700 
                 transition-all duration-300 hover:shadow-[0_0_15px_#3b82f6]/40 hover:scale-[1.02] flex-grow"
    >
      <h2 className="text-lg font-semibold mb-4 text-gray-100">Current Matchup</h2>
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Image src="/avatars/hulk.png" alt="World Breaker" width={48} height={48} className="rounded-full" />
          <div>
            <p className="font-semibold text-white">World Breaker</p>
            <p className="text-gray-400 text-sm">142.6</p>
          </div>
        </div>
        <p className="text-gray-400 text-sm">vs</p>
        <div className="flex items-center space-x-3">
          <Image src="/avatars/default.png" alt="Opponent" width={48} height={48} className="rounded-full" />
          <div>
            <p className="font-semibold text-white">The Thunderbolts</p>
            <p className="text-gray-400 text-sm">128.3</p>
          </div>
        </div>
      </div>
    </Link>
  </div>

  {/* ===== RIGHT SIDE (LEAGUE CHAT) ===== */}
  <div className="bg-[#1a2634] rounded-lg shadow-lg border border-gray-700 flex flex-col h-[400px]">
    <h2 className="text-lg font-semibold text-gray-100 px-4 pt-4 pb-2 border-b border-gray-700">
      League Chat
    </h2>

    {/* Scrollable message area */}
  <div className="flex-1 overflow-y-auto space-y-2 pr-2">
    {messages.map((msg, index) => (
      <div
        key={index}
        className={`flex ${msg.sender === loggedInManager ? "justify-end" : "justify-start"}`}
      >
        <div
          className={`px-3 py-2 rounded-lg max-w-[50%] text-medium ${
            msg.sender === loggedInManager
              ? "bg-blue-600 text-white self-end"
              : "bg-gray-700 text-gray-100 self-start"
          }`}
        >
          {msg.text}
        </div>
      </div>
    ))}
    <div ref={chatEndRef} />
  </div>

  {/* Fixed input bar at the bottom */}
  <div className="mt-3 flex items-center gap-2">
    <input
      type="text"
      value={chatInput}
      onChange={(e) => setChatInput(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && handleSend()}
      placeholder="Type a message..."
      className="flex-1 bg-gray-700 text-white rounded-md px-3 py-2 text-sm outline-none"
    />
    <button
      onClick={handleSend}
      className="bg-blue-600 hover:bg-blue-500 text-white rounded-md px-4 py-2 text-sm font-medium"
    >
      Send
    </button>
  </div>
</div>
</div>

      {/* ===== STARTING ROSTER ===== */}
      <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-lg bg-[#1a2634] mb-10">
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-700">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Viewing Week:</span>
            <select className="bg-[#0d1422] border border-gray-600 rounded px-2 py-1 text-gray-300">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((week) => (
                <option key={week}>Week {week}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm">Add Players</button>
            <button className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm">Drop Players</button>
            <button className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded text-sm">Trade</button>
          </div>
        </div>

        <table className="min-w-full text-left text-sm text-gray-300">
          <thead className="bg-[#182233] text-gray-100">
            <tr>
              <th className="px-4 py-3">Player</th>
              <th className="px-2 py-3">Action</th>
              <th className="px-3 py-3">Pos</th>
              <th className="px-3 py-3">Opponent</th>
              <th className="px-3 py-3">Game Time</th>
              <th className="px-3 py-3 text-right">Proj</th>
            </tr>
          </thead>
          <tbody>
            {startingRoster.map((p, idx) => (
              <tr key={idx} className="border-t border-gray-700 hover:bg-[#1f2a3d] transition">
                <td className="px-4 py-3 flex items-center gap-3">
                  <Image src="/avatars/default.png" alt={p.name} width={32} height={32} className="rounded-full" />
                  <div>
                    <p className="font-medium text-white flex items-center gap-2">
                      {p.name}
                      {p.contract && (
                        <span
                          onMouseEnter={() => setHoveredContract(idx)}
                          onMouseLeave={() => setHoveredContract(null)}
                          className={`text-xs px-2 py-0.5 rounded border cursor-pointer transition 
                            ${hoveredContract === idx ? "bg-blue-500 text-white border-blue-400" : "bg-gray-700 border-gray-600 text-gray-300"}`}
                        >
                          C
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-gray-400">{p.position}</p>
                  </div>
                </td>
                <td className="px-2 py-3">
                  <button className="bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded text-xs">MOVE</button>
                </td>
                <td className="px-3 py-3">{p.position}</td>
                <td className="px-3 py-3">{p.opponent}</td>
                <td className="px-3 py-3">{p.time}</td>
                <td className="px-3 py-3 text-right">{p.proj}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ===== BENCH SECTION ===== */}
      <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-lg bg-[#1a2634]">
        <h2 className="text-lg font-semibold px-4 py-3 border-b border-gray-700 text-gray-100">Bench</h2>
        <table className="min-w-full text-left text-sm text-gray-300">
          <thead className="bg-[#182233] text-gray-100">
            <tr>
              <th className="px-4 py-3">Player</th>
              <th className="px-2 py-3">Action</th>
              <th className="px-3 py-3">Pos</th>
              <th className="px-3 py-3">Opponent</th>
              <th className="px-3 py-3">Game Time</th>
              <th className="px-3 py-3 text-right">Proj</th>
            </tr>
          </thead>
          <tbody>
            {benchRoster.map((p, idx) => (
              <tr key={idx} className="border-t border-gray-700 hover:bg-[#1f2a3d] transition">
                <td className="px-4 py-3 flex items-center gap-3">
                  <Image src="/avatars/default.png" alt={p.name} width={32} height={32} className="rounded-full" />
                  <div>
                    <p className="font-medium text-white">{p.name}</p>
                    <p className="text-xs text-gray-400">{p.position}</p>
                  </div>
                </td>
                <td className="px-2 py-3">
                  <button className="bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded text-xs">MOVE</button>
                </td>
                <td className="px-3 py-3">{p.position}</td>
                <td className="px-3 py-3">{p.opponent}</td>
                <td className="px-3 py-3">{p.time}</td>
                <td className="px-3 py-3 text-right">{p.proj}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}