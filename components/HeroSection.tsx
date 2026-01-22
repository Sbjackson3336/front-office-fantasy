'use client';
import React from 'react';

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center min-h-[80vh] px-6 bg-gradient-to-br from-[#0b1622] via-[#13293d] to-[#1b2838] text-white overflow-hidden">
      {/* Background Overlay - Chalkboard Texture */}
      <div
        className="absolute inset-0 bg-[url('/images/chalkboard-texture.png')] bg-cover bg-center opacity-10"
        aria-hidden="true"
      />

      {/* Football Play Overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 800 400"
      >
        <path
          d="M100,300 L200,200 M200,200 L300,100 M300,100 L400,200 M400,200 L500,300"
          stroke="white"
          strokeWidth="3"
          strokeDasharray="8 8"
          fill="none"
        />
        <circle cx="100" cy="300" r="6" fill="white" />
        <circle cx="300" cy="100" r="6" fill="white" />
        <circle cx="500" cy="300" r="6" fill="white" />
        <text x="320" y="90" fill="white" fontSize="14" fontWeight="bold">
          QB
        </text>
      </svg>

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 animate-fade-in">
          Front Office Fantasy
          <br />
          <span className="text-2xl md:text-2xl block text-blue-400">Salary Caps Reimagined: The Season-Based Contract System</span>
        </h1>
        <p className="text-lg md:text-xl mb-10 text-gray-300">
          You are the GM. Decide who gets a franchise tag and who hits the market.
          With a commissioner-defined season cap, every roster decision is a
          high-stakes investment.
        </p>
        <div className="flex justify-center gap-6">
          <button className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-6 py-3 rounded-lg transition-transform transform hover:scale-105">
            Create a League
          </button>
          <button className="border border-blue-400 hover:bg-blue-400 hover:text-white text-blue-400 font-semibold px-6 py-3 rounded-lg transition-transform transform hover:scale-105">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
