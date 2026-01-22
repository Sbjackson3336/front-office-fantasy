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
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

type Player = {
  name: string;
  pos: string;
  team: string;
  points: number;
  proj: number;
  stats: string;
};

type Team = {
  name: string;
  record: string;
  standing: string;
  score: number;
  projected: number;
  winProb: number;
  starters: Player[];
  bench: Player[];
  ir: Player[];
};

const mockMatchups: { id: number; teamA: Team; teamB: Team }[] = [
  {
    id: 1,
    teamA: {
      name: "World Breaker",
      record: "9-1",
      standing: "#1",
      score: 142.5,
      projected: 148.2,
      winProb: 78,
      starters: [
        { name: "Patrick Mahomes", pos: "QB", team: "KC", points: 28.6, proj: 27.3, stats: "305 yds, 3 TD" },
        { name: "Christian McCaffrey", pos: "RB", team: "SF", points: 22.1, proj: 20.4, stats: "105 yds, 1 TD" },
        { name: "Justin Jefferson", pos: "WR", team: "MIN", points: 18.3, proj: 17.6, stats: "6 REC, 89 yds" },
        { name: "Amon-Ra St. Brown", pos: "WR", team: "DET", points: 14.2, proj: 16.9, stats: "5 REC, 70 yds" },
        { name: "Travis Kelce", pos: "TE", team: "KC", points: 17.5, proj: 15.2, stats: "7 REC, 92 yds" },
        { name: "BUF Defense", pos: "D/ST", team: "BUF", points: 12, proj: 10.3, stats: "2 sacks, 1 INT" },
        { name: "Justin Tucker", pos: "K", team: "BAL", points: 7.8, proj: 9.0, stats: "2 FG, 1 XP" },
      ],
      bench: [
        { name: "Calvin Ridley", pos: "WR", team: "JAX", points: 8.5, proj: 10.7, stats: "3 REC, 42 yds" },
        { name: "Tony Pollard", pos: "RB", team: "DAL", points: 6.3, proj: 11.5, stats: "45 yds" },
      ],
      ir: [{ name: "Nick Chubb", pos: "RB", team: "CLE", points: 0, proj: 0, stats: "IR" }],
    },
    teamB: {
      name: "Gridiron Gods",
      record: "6-4",
      standing: "#3",
      score: 116.9,
      projected: 122.1,
      winProb: 22,
      starters: [
        { name: "Josh Allen", pos: "QB", team: "BUF", points: 26.7, proj: 28.5, stats: "298 yds, 2 TD, 1 INT" },
        { name: "Saquon Barkley", pos: "RB", team: "NYG", points: 20.4, proj: 19.8, stats: "110 yds, 1 TD" },
        { name: "Ja'Marr Chase", pos: "WR", team: "CIN", points: 14.9, proj: 18.3, stats: "6 REC, 75 yds" },
        { name: "CeeDee Lamb", pos: "WR", team: "DAL", points: 17.8, proj: 17.1, stats: "7 REC, 88 yds" },
        { name: "Mark Andrews", pos: "TE", team: "BAL", points: 11.2, proj: 12.9, stats: "4 REC, 56 yds" },
        { name: "PHI Defense", pos: "D/ST", team: "PHI", points: 10, proj: 9.4, stats: "3 sacks" },
        { name: "Jake Elliott", pos: "K", team: "PHI", points: 6.0, proj: 8.0, stats: "2 FG" },
      ],
      bench: [
        { name: "Mike Evans", pos: "WR", team: "TB", points: 7.3, proj: 12.1, stats: "3 REC, 48 yds" },
        { name: "Najee Harris", pos: "RB", team: "PIT", points: 10.8, proj: 11.0, stats: "68 yds, 1 TD" },
      ],
      ir: [{ name: "Cooper Kupp", pos: "WR", team: "LAR", points: 0, proj: 0, stats: "IR" }],
    },
  },
  {
    id: 2,
    teamA: {
      name: "Thunderbolts",
      record: "7-3",
      standing: "#2",
      score: 131.4,
      projected: 138.9,
      winProb: 62,
      starters: [
        { name: "Joe Burrow", pos: "QB", team: "CIN", points: 23.1, proj: 24.7, stats: "280 yds, 2 TD" },
        { name: "Derrick Henry", pos: "RB", team: "TEN", points: 18.5, proj: 17.4, stats: "102 yds, 1 TD" },
        { name: "Stefon Diggs", pos: "WR", team: "BUF", points: 15.6, proj: 18.0, stats: "6 REC, 78 yds" },
        { name: "Keenan Allen", pos: "WR", team: "LAC", points: 17.2, proj: 15.9, stats: "8 REC, 92 yds" },
        { name: "Dallas Goedert", pos: "TE", team: "PHI", points: 9.4, proj: 10.5, stats: "4 REC, 50 yds" },
        { name: "49ers Defense", pos: "D/ST", team: "SF", points: 13.2, proj: 9.8, stats: "3 sacks, 1 INT" },
        { name: "Tyler Bass", pos: "K", team: "BUF", points: 8.0, proj: 8.5, stats: "2 FG, 2 XP" },
      ],
      bench: [
        { name: "Chris Olave", pos: "WR", team: "NO", points: 10.4, proj: 12.3, stats: "4 REC, 60 yds" },
        { name: "Javonte Williams", pos: "RB", team: "DEN", points: 9.8, proj: 10.1, stats: "85 yds" },
      ],
      ir: [],
    },
    teamB: {
      name: "Steel Curtain",
      record: "5-5",
      standing: "#5",
      score: 124.3,
      projected: 126.2,
      winProb: 38,
      starters: [
        { name: "Lamar Jackson", pos: "QB", team: "BAL", points: 25.6, proj: 25.9, stats: "320 yds, 2 TD, 40 rush yds" },
        { name: "Josh Jacobs", pos: "RB", team: "LV", points: 19.7, proj: 18.2, stats: "115 yds, 1 TD" },
        { name: "Tyreek Hill", pos: "WR", team: "MIA", points: 24.3, proj: 21.4, stats: "8 REC, 120 yds, 1 TD" },
        { name: "DK Metcalf", pos: "WR", team: "SEA", points: 12.9, proj: 14.7, stats: "5 REC, 70 yds" },
        { name: "Evan Engram", pos: "TE", team: "JAX", points: 10.0, proj: 9.3, stats: "4 REC, 45 yds" },
        { name: "Cowboys Defense", pos: "D/ST", team: "DAL", points: 9.8, proj: 10.5, stats: "2 sacks, 1 INT" },
        { name: "Brandon McManus", pos: "K", team: "JAX", points: 6.5, proj: 8.2, stats: "2 FG, 1 XP" },
      ],
      bench: [
        { name: "Amari Cooper", pos: "WR", team: "CLE", points: 7.9, proj: 10.2, stats: "3 REC, 48 yds" },
        { name: "Dalvin Cook", pos: "RB", team: "NYJ", points: 4.1, proj: 9.1, stats: "40 yds" },
      ],
      ir: [],
    },
  },
];

export default function MatchupPage() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextMatchup = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % mockMatchups.length);
  };

  const prevMatchup = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + mockMatchups.length) % mockMatchups.length);
  };

  const matchup = mockMatchups[current];
  const { teamA, teamB } = matchup;

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir < 0 ? 200 : -200, opacity: 0 }),
  };

  const renderRoster = (players: Player[], isRightSide = false) => (
    <div className="bg-[#1a2433] rounded-lg p-6 shadow-md">
      {players.map((player, i) => (
        <div key={i} className="flex justify-between border-b border-gray-700 py-2 items-center">
          {isRightSide ? (
            <>
              <div className="text-left">
                <p className="text-white font-bold text-right">{player.points.toFixed(1)}</p>
                <p className="text-xs text-gray-400 text-right">Proj: {player.proj.toFixed(1)}</p>
              </div>
              <div className="text-right">
                <p className="text-white font-bold">
                  {player.name} <span className="text-sm text-gray-400">({player.pos})</span>
                </p>
                <p className="text-xs text-gray-400">
                  {player.team} | {player.stats}
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-white font-bold">
                  {player.name} <span className="text-sm text-gray-400">({player.pos})</span>
                </p>
                <p className="text-xs text-gray-400">
                  {player.team} | {player.stats}
                </p>
              </div>
              <div className="text-right">
                <p className="text-white font-bold">{player.points.toFixed(1)}</p>
                <p className="text-xs text-gray-400">Proj: {player.proj.toFixed(1)}</p>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d1422] to-[#1c2838] text-gray-100 px-10 py-12">
      <div className="relative bg-[#1a2433] p-6 rounded-lg shadow-md mb-10 overflow-hidden">
        {/* Divider Line */}
        <div className="absolute left-1/2 top-0 h-full w-[0px] bg-gray-700 opacity-60" />

        <div className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer" onClick={prevMatchup}>
          <ArrowLeftIcon className="h-8 w-8 text-gray-300 hover:text-white" />
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer" onClick={nextMatchup}>
          <ArrowRightIcon className="h-8 w-8 text-gray-300 hover:text-white" />
        </div>

        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={matchup.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <div className="flex justify-between items-center">
              <div className="text-center w-1/3">
                <h2 className="text-xl font-bold">{teamA.name}</h2>
                <p className="text-sm text-gray-400">
                  {teamA.record} | {teamA.standing}
                </p>
                <p className="text-4xl font-bold mt-2">{teamA.score.toFixed(1)}</p>
                <p className="text-sm text-gray-400">Proj: {teamA.projected.toFixed(1)}</p>
              </div>

              <div className="text-center">
                <span className="text-gray-300 font-semibold text-lg">vs.</span>
              </div>

              <div className="text-center w-1/3">
                <h2 className="text-xl font-bold">{teamB.name}</h2>
                <p className="text-sm text-gray-400">
                  {teamB.record} | {teamB.standing}
                </p>
                <p className="text-4xl font-bold mt-2">{teamB.score.toFixed(1)}</p>
                <p className="text-sm text-gray-400">Proj: {teamB.projected.toFixed(1)}</p>
              </div>
            </div>

            {/* Split Win Probability Bars */}
            <div className="mt-6 flex items-center justify-between space-x-2">
              <div
                className="h-4 rounded-l-md transition-all duration-500"
                style={{
                  width: `${teamA.winProb}%`,
                  backgroundColor:
                    teamA.winProb >= 76
                      ? "#16a34a"
                      : teamA.winProb >= 50
                      ? "#84cc16"
                      : teamA.winProb >= 35
                      ? "#eab308"
                      : teamA.winProb >= 20
                      ? "#f97316"
                      : "#dc2626",
                }}
              ></div>
              <div
                className="h-4 rounded-r-md transition-all duration-500"
                style={{
                  width: `${teamB.winProb}%`,
                  backgroundColor:
                    teamB.winProb >= 76
                      ? "#16a34a"
                      : teamB.winProb >= 50
                      ? "#84cc16"
                      : teamB.winProb >= 35
                      ? "#eab308"
                      : teamB.winProb >= 20
                      ? "#f97316"
                      : "#dc2626",
                }}
              ></div>
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span>{teamA.winProb}% chance to win</span>
              <span>{teamB.winProb}% chance to win</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Roster Comparison */}
      <div className="grid grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">{teamA.name} Starting Roster</h3>
          {renderRoster(teamA.starters)}
          <h3 className="text-lg font-semibold mt-6 mb-4">{teamA.name} Bench</h3>
          {renderRoster(teamA.bench)}
          {teamA.ir.length > 0 && (
            <>
              <h3 className="text-lg font-semibold mt-6 mb-4">{teamA.name} IR</h3>
              {renderRoster(teamA.ir)}
            </>
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-right">{teamB.name} Starting Roster</h3>
          {renderRoster(teamB.starters, true)}
          <h3 className="text-lg font-semibold mt-6 mb-4 text-right">{teamB.name} Bench</h3>
          {renderRoster(teamB.bench, true)}
          {teamB.ir.length > 0 && (
            <>
              <h3 className="text-lg font-semibold mt-6 mb-4 text-right">{teamB.name} IR</h3>
              {renderRoster(teamB.ir, true)}
            </>
          )}
        </div>
      </div>
    </div>
  );
}