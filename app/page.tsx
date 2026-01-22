"use client";

import PageTransition from "@/components/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <main
        className="relative min-h-screen flex flex-col justify-center items-center 
                   text-center text-gray-100 bg-[#1a2634] overflow-hidden"
      >
        {/* Chalkboard background image */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/90 bg-center opacity-20"
          style={{ backgroundImage: "url('images/chalkboard-texture.jpg')" }}
        />

        {/* Transparent logo watermark */}
        <div
          className="absolute inset-0 flex justify-center items-center opacity-10"
          style={{ zIndex: 0 }}
        >
          <img
            src="images/logo-watermark.png"
            alt="Front Office Fantasy Watermark"
            className="w-[40%] max-w-[500px] object-contain"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-blue-400">
            Front Office Fantasy
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-200">
            Salary Caps Reimagined: The Season-Based Contract System
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            You are the GM. Decide who gets a franchise tag and who hits the market. 
            With a commissioner-defined season cap, every roster decision is a high-stakes investment.
          </p>

          <div className="flex justify-center space-x-4">
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200">
              Create a League
            </button>
            <button className="px-6 py-3 border border-blue-400 text-blue-400 hover:bg-blue-600 hover:text-white font-semibold rounded-lg transition-all duration-200">
              Learn More
            </button>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}