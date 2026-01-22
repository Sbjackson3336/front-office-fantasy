"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import { XMarkIcon } from "@heroicons/react/24/solid";

export default function TradesPage() {
  const [selectedTrade, setSelectedTrade] = useState<number | null>(0);
  const [showProposal, setShowProposal] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "Sarah", text: "Hey, interested in swapping Olave for Barkley?" },
    { sender: "You", text: "Possibly — let's talk numbers!" },
  ]);

  const loggedInManager = "You";
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll chat to bottom automatically
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Mock trade data
  const trades = [
    {
      id: 0,
      manager: "Sarah",
      youReceive: [{ name: "Chris Olave", contract: 3 }],
      sheReceives: [{ name: "Saquon Barkley", contract: 2 }],
      yourCap: { total: 10, used: 6, remaining: 4 },
      herCap: { total: 10, used: 7, remaining: 3 },
    },
  ];

  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);
  const [yourTradeSeasons, setYourTradeSeasons] = useState(0);
  const [herTradeSeasons, setHerTradeSeasons] = useState(0);

  const selected = trades[selectedTrade ?? 0];

  // Animate cap recalculation
  const yourCapValue = useMotionValue(selected.yourCap.remaining);
  const herCapValue = useMotionValue(selected.herCap.remaining);
  const yourCapAnim = useSpring(yourCapValue, { stiffness: 100, damping: 20 });
  const herCapAnim = useSpring(herCapValue, { stiffness: 100, damping: 20 });

  const calculateCapImpact = useMemo(() => {
    const baseYourRemaining = selected.yourCap.remaining;
    const baseHerRemaining = selected.herCap.remaining;
    const yourChange = yourTradeSeasons - herTradeSeasons;
    const herChange = herTradeSeasons - yourTradeSeasons;

    return {
      your: baseYourRemaining + yourChange,
      her: baseHerRemaining + herChange,
      yourDelta: yourChange,
      herDelta: herChange,
    };
  }, [yourTradeSeasons, herTradeSeasons, selected]);

  useEffect(() => {
    yourCapValue.set(calculateCapImpact.your);
    herCapValue.set(calculateCapImpact.her);
  }, [calculateCapImpact, yourCapValue, herCapValue]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    setMessages((prev) => [...prev, { sender: loggedInManager, text: chatInput.trim() }]);
    setChatInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSendMessage();
  };

  const capImpactColor = (delta: number) =>
    delta > 0 ? "text-green-400" : delta < 0 ? "text-red-400" : "text-gray-300";

  // --- Mock rosters for trade proposal modal ---
  const yourRoster = [
    { name: "Patrick Mahomes", contract: 3 },
    { name: "Justin Jefferson", contract: 3 },
    { name: "Lamar Jackson", contract: 1 },
    { name: "Najee Harris", contract: 0 },
  ];

  const herRoster = [
    { name: "Saquon Barkley", contract: 2 },
    { name: "Chris Olave", contract: 3 },
    { name: "CeeDee Lamb", contract: 3 },
  ];

  const draftPicks = [
    "2026 1st Round Pick",
    "2026 2nd Round Pick",
    "2026 3rd Round Pick",
    "2027 1st Round Pick",
    "2027 2nd Round Pick",
    "2027 3rd Round Pick",
  ];

  const toggleSelection = (playerName: string) => {
    setSelectedPlayers((prev) =>
      prev.includes(playerName)
        ? prev.filter((p) => p !== playerName)
        : [...prev, playerName]
    );
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#0d1422] via-[#1b2b3f] to-[#24384d] text-gray-100 p-8 pt-12 flex overflow-hidden">
      {/* LEFT SIDEBAR */}
      <div className="w-1/4 pr-6 space-y-4 overflow-y-auto">
        <h1 className="text-2xl font-bold text-white mb-4">Trade Center</h1>
        {trades.map((trade, i) => (
          <div
            key={i}
            onClick={() => setSelectedTrade(i)}
            className={`p-4 rounded-lg cursor-pointer transition ${
              selectedTrade === i ? "bg-[#2f445e]" : "bg-[#1a2838]"
            } hover:bg-[#2f445e]`}
          >
            <div className="font-semibold text-lg">{trade.manager}</div>
            <div className="text-sm text-gray-400">1 new message</div>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE: TRADE DETAILS */}
      <div className="flex-1 flex flex-col relative pb-24">
        {/* TRADE OFFER BOX */}
        <div className="bg-[#1a2838] rounded-lg p-6 relative mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white text-left">
              Trade with {selected.manager}
            </h2>
            <button
              onClick={() => setShowProposal(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white text-sm font-semibold"
            >
              Propose Trade
            </button>
          </div>

          <div className="grid grid-cols-2 relative">
            {/* YOU RECEIVE */}
            <div className="text-left pl-4">
              <h3 className="text-gray-400 mb-2 font-semibold">You Receive</h3>
              {selected.youReceive.map((p, i) => (
                <div key={i} className="text-white mb-1 flex items-center gap-2">
                  {p.name}
                  <span
                    className="text-xs bg-blue-700/50 px-2 py-0.5 rounded-full cursor-pointer hover:bg-blue-700/70"
                    title={`${p.contract} seasons remaining`}
                  >
                    C
                  </span>
                </div>
              ))}
              <div className="mt-4 text-gray-300 space-y-1">
                <div>Total: {selected.yourCap.total}</div>
                <div>Used: {selected.yourCap.used}</div>
                <div>Remaining: {selected.yourCap.remaining}</div>
              </div>
            </div>

            {/* Divider */}
            <div className="absolute left-1/2 top-4 bottom-4 w-px bg-gray-500/40"></div>

            {/* OTHER MANAGER */}
            <div className="text-left pl-8">
              <h3 className="text-gray-400 mb-2 font-semibold">
                {selected.manager} Receives
              </h3>
              {selected.sheReceives.map((p, i) => (
                <div key={i} className="text-white mb-1 flex items-center gap-2">
                  {p.name}
                  <span
                    className="text-xs bg-blue-700/50 px-2 py-0.5 rounded-full cursor-pointer hover:bg-blue-700/70"
                    title={`${p.contract} seasons remaining`}
                  >
                    C
                  </span>
                </div>
              ))}
              <div className="mt-4 text-gray-300 space-y-1">
                <div>Total: {selected.herCap.total}</div>
                <div>Used: {selected.herCap.used}</div>
                <div>Remaining: {selected.herCap.remaining}</div>
              </div>
            </div>
          </div>
        </div>

        {/* TRADE IMPACT DIVIDER */}
        <div className="text-center text-gray-400 mb-4">
          ⬇️ Trade Impact on Cap Space ⬇️
        </div>

        {/* CAP IMPACT BOX */}
        <div className="bg-[#1a2838] rounded-lg p-6 mb-6 relative grid grid-cols-2">
          {/* YOU */}
          <div className="text-left pl-4">
            <h3 className="text-gray-400 mb-2 font-semibold">You</h3>
            <div className="text-gray-300 space-y-1">
              <div>Total: {selected.yourCap.total}</div>
              <div>Used: {selected.yourCap.used}</div>
              <motion.div className="flex gap-1">
                Remaining:{" "}
                <motion.span
                  animate={{
                    color:
                      calculateCapImpact.yourDelta > 0
                        ? "#4ade80"
                        : calculateCapImpact.yourDelta < 0
                        ? "#f87171"
                        : "#d1d5db",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {calculateCapImpact.your.toFixed(1)}{" "}
                  {calculateCapImpact.yourDelta !== 0 && (
                    <span>
                      ({calculateCapImpact.yourDelta > 0 ? "+" : ""}
                      {calculateCapImpact.yourDelta.toFixed(1)})
                    </span>
                  )}
                </motion.span>
              </motion.div>
            </div>
          </div>

          {/* Divider */}
          <div className="absolute left-1/2 top-4 bottom-4 w-px bg-gray-500/40"></div>

          {/* OTHER MANAGER */}
          <div className="text-left pl-8">
            <h3 className="text-gray-400 mb-2 font-semibold">{selected.manager}</h3>
            <div className="text-gray-300 space-y-1">
              <div>Total: {selected.herCap.total}</div>
              <div>Used: {selected.herCap.used}</div>
              <motion.div className="flex gap-1">
                Remaining:{" "}
                <motion.span
                  animate={{
                    color:
                      calculateCapImpact.herDelta > 0
                        ? "#4ade80"
                        : calculateCapImpact.herDelta < 0
                        ? "#f87171"
                        : "#d1d5db",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {calculateCapImpact.her.toFixed(1)}{" "}
                  {calculateCapImpact.herDelta !== 0 && (
                    <span>
                      ({calculateCapImpact.herDelta > 0 ? "+" : ""}
                      {calculateCapImpact.herDelta.toFixed(1)})
                    </span>
                  )}
                </motion.span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* CHAT SECTION */}
        <div className="flex-1 overflow-y-auto pr-2">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex mb-2 ${
                msg.sender === loggedInManager ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-[75%] ${
                  msg.sender === loggedInManager
                    ? "bg-blue-600 text-white"
                    : "bg-[#2f445e] text-gray-100"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* FIXED CHAT BAR */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#1a2838] px-6 py-4 border-t border-gray-700 flex items-center">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 bg-[#0d1422] text-gray-100 rounded-lg px-4 py-2 mr-2 outline-none"
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white font-semibold"
          >
            Send
          </button>
        </div>
      </div>

      {/* === TRADE PROPOSAL MODAL === */}
      <AnimatePresence>
        {showProposal && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-[#1a2838] rounded-lg w-11/12 max-w-5xl p-8 relative"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <button
                onClick={() => setShowProposal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>

              <h2 className="text-2xl font-bold text-white mb-6">
                Create Trade Proposal with {selected.manager}
              </h2>

              <div className="grid grid-cols-2 gap-8">
                {/* YOUR ROSTER */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-300">Your Roster</h3>
                  {yourRoster.map((p) => (
                    <div
                      key={p.name}
                      className="flex items-center justify-between bg-[#2f445e]/40 px-4 py-2 rounded-md mb-2"
                    >
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleSelection(p.name)}
                          className={`w-4 h-4 rounded-full border border-gray-400 ${
                            selectedPlayers.includes(p.name)
                              ? "bg-blue-600 border-blue-600"
                              : "bg-transparent"
                          }`}
                        ></button>
                        <span className="text-gray-100">{p.name}</span>
                        <span
                          className="text-xs bg-blue-700/50 px-2 py-0.5 rounded-full cursor-pointer hover:bg-blue-700/70"
                          title={`${p.contract} seasons remaining`}
                        >
                          C
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Trade Seasons */}
                  <div className="mt-4">
                    <label className="block text-gray-300 mb-1 text-sm">
                      Trade Seasons:
                    </label>
                    <select
                      value={yourTradeSeasons}
                      onChange={(e) => setYourTradeSeasons(Number(e.target.value))}
                      className="bg-[#0d1422] text-gray-100 rounded-md px-3 py-2 w-full"
                    >
                      <option value={0}>None</option>
                      {[0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((val) => (
                        <option key={val} value={val}>
                          {val} seasons
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Draft Picks */}
                  <div className="mt-6">
                    <h4 className="text-gray-300 mb-2">Draft Picks</h4>
                    {draftPicks.map((pick) => (
                      <div
                        key={pick}
                        className="flex items-center gap-2 mb-2 text-gray-100"
                      >
                        <button
                          onClick={() => toggleSelection(pick)}
                          className={`w-4 h-4 rounded-full border border-gray-400 ${
                            selectedPlayers.includes(pick)
                              ? "bg-blue-600 border-blue-600"
                              : "bg-transparent"
                          }`}
                        ></button>
                        {pick}
                      </div>
                    ))}
                  </div>
                </div>

                {/* OPPONENT ROSTER */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-300">
                    {selected.manager}&apos;s Roster
                  </h3>
                  {herRoster.map((p) => (
                    <div
                      key={p.name}
                      className="flex items-center justify-between bg-[#2f445e]/40 px-4 py-2 rounded-md mb-2"
                    >
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleSelection(p.name)}
                          className={`w-4 h-4 rounded-full border border-gray-400 ${
                            selectedPlayers.includes(p.name)
                              ? "bg-blue-600 border-blue-600"
                              : "bg-transparent"
                          }`}
                        ></button>
                        <span className="text-gray-100">{p.name}</span>
                        <span
                          className="text-xs bg-blue-700/50 px-2 py-0.5 rounded-full cursor-pointer hover:bg-blue-700/70"
                          title={`${p.contract} seasons remaining`}
                        >
                          C
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Trade Seasons */}
                  <div className="mt-4">
                    <label className="block text-gray-300 mb-1 text-sm">
                      Trade Seasons:
                    </label>
                    <select
                      value={herTradeSeasons}
                      onChange={(e) => setHerTradeSeasons(Number(e.target.value))}
                      className="bg-[#0d1422] text-gray-100 rounded-md px-3 py-2 w-full"
                    >
                      <option value={0}>None</option>
                      {[0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((val) => (
                        <option key={val} value={val}>
                          {val} seasons
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Draft Picks */}
                  <div className="mt-6">
                    <h4 className="text-gray-300 mb-2">Draft Picks</h4>
                    {draftPicks.map((pick) => (
                      <div
                        key={pick}
                        className="flex items-center gap-2 mb-2 text-gray-100"
                      >
                        <button
                          onClick={() => toggleSelection(pick)}
                          className={`w-4 h-4 rounded-full border border-gray-400 ${
                            selectedPlayers.includes(pick)
                              ? "bg-blue-600 border-blue-600"
                              : "bg-transparent"
                          }`}
                        ></button>
                        {pick}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-center mt-8">
                <button
                  onClick={() => setShowProposal(false)}
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md text-white font-semibold"
                >
                  Submit Trade Proposal
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}