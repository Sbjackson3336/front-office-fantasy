"use client";

import React from "react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0d1422] via-[#1b2b3f] to-[#24384d] text-gray-100 p-8 pt-12">
      <section className="max-w-6xl mx-auto space-y-12">

        {/* Fixed Watermark Background */}
      <div className="fixed inset-0 flex justify-center items-center pointer-events-none z-0">
        <Image
          src="/images/logo-watermark.png"
          alt="Front Office Fantasy Watermark"
          width={550}
          height={550}
          className="opacity-5 select-none object-contain"
        />
      </div>
        
        {/* Page Title */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-blue-400 tracking-wide">
            About Front Office Fantasy
          </h1>
          <p className="text-gray-400 italic">
            A new era of fantasy football — part strategy, part front office mastery
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">What is Front Office Fantasy?</h2>
          <p className="text-gray-200 leading-relaxed">
            Front Office Fantasy reimagines traditional fantasy football by introducing multi-season
            player contracts, salary caps based on <strong>seasons</strong> instead of money, and a
            dynamic front-office structure that rewards long-term planning. Each roster move,
            contract, and tag matters — every decision carries weight across seasons.
          </p>
        </div>

        {/* Contracts & The Season-Based Salary Cap */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">Contracts & The Season-Based Salary Cap</h2>
          <p className="text-gray-200 leading-relaxed">
            Each team operates under a <strong>Season-based Salary cap</strong>. Instead of managing
            money, you manage seasons — the length of player contracts. Managers decide how to allocate 
            those 10 seasons across their rosters. Star players may demand longer commitments, 
            while short-term deals offer flexibility.
          </p>
          <p className="text-gray-200 leading-relaxed">
            Once a player’s contract expires, they become a <strong>Free Agent</strong> and and can be
            drafted by anyone in the following season’s draft.
          </p>
          <p className="text-gray-200 leading-relaxed">
            💡 Example: You sign Justin Jefferson to a 3-season deal. That takes up 3 of your 10 total
            seasons. You now have 7 seasons left to distribute among other players on your roster.
          </p>
        </div>
        
        {/* Franchise Tags and Rookie Deals */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">Franchise Tags and Rookie Deals</h2>
          <p className="text-gray-200 leading-relaxed">
            <strong>Franchise Tag:</strong> Each offseason, you can choose to  <strong>franchise tag</strong>
            one player that was previously signed to a contract on your roster, keeping them for an additional
            season beyond their contract expiration — but it comes at a higher cost to your cap flexibility.
            Franchise tagging a player will cost you a 1.5 seasons against your cap instead of the traditional 1.
          </p>
          <p className="text-gray-200 leading-relaxed">
            <strong>Rookie Deal:</strong> If you draft a rookie and choose to sign him to a contract at the
            end of his rookie year, each year of his contract will only count towards half of a season towards
            your salary cap (max of 5 NFL seasons/2.5 salary cap seasons).
          </p>
          <p className="text-gray-200 leading-relaxed">
            💡 Example: You sign Ashton Jeanty to a 5-season deal at the end of his rookie NFL season. That takes
            up 2.5 of your 10 total seasons of your salary cap. You now have 7.5 seasons left to distribute among
            other players on your roster.
          </p>
        </div>

        {/* Free Agency/Waivers and Dead Cap System */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">Free Agency/Waivers & Dead Cap System</h2>
          <p className="text-gray-200 leading-relaxed">
            A contract only expires at the end of the fantasy season after the amount of seasons they were signed
            to comes to an end. Once a player’s contract expires, he cannot be re-signed under contract to the
            same roster of the league manager that had him under contract (unless he is being franchise tagged).
            That player cannot be signed off of waivers by any other team in the off-season, instead they are
            re-entered into the draft and can be drafted by any league manager (including the previous owner) in
            the next season’s free agent draft.
          </p>
          <p className="text-gray-200 leading-relaxed">
            Waivers for non-contracted players operate as normal, with options to have a FAAB (Free Agency
            Acquisition Budget) system or claim-based waivers that run reverse-order of standings. Those settings
            will depend on how your league is set up by the league manager. For a player that is under contract,
            they can not be dropped before their contract expires.
          </p>
          <p className="text-gray-200 leading-relaxed">
            <strong>Dead Cap System Option:</strong> Alternatively, if a league would like the option to drop
            players that have an active contract, they can choose to do so. However, it will be under a dead cap
            system to prevent members from dumping underperforming players mid-contract to free up cap space to
            use on other players. Under this system, there are three possible options league managers will have
            (these will be selectable options that self-populate when selecting a player under contract to drop)
            when dropping a player and three possible outcomes that can happen if another league manager chooses
            to pick that player up
          </p>
           <p className="list-disc list-inside text-gray-200 leading-relaxed">
            <li>
               <strong>Option 1: - Waived Player</strong> A player that is ‘waived’ by a league manager has their
            contract attached directly to themself so any manager that picks them up off the waiver wire willingly
            takes on the remainder of that contract
            </li>
          </p>
           <p className="list-disc list-inside text-gray-200 leading-relaxed">
            <li>
               <strong>Option 2: - Released Player</strong> A player that is dropped as a ‘released’ player has
               the league manager that dropped them retain the rights to their contract until another league manager
               attempts to pick them up. When another league manager attempts to pick up a released player, they
               automatically enter into a negotiation with the manager that dropped them and they can decide to
               split the remaining contract, take on their remaining contract in full (like a waived player) or
               offer some other form of compensation to the league manager that dropped them (such as picks, seasons,
               orplayers) to make up for the dead cap hit they will incur at the end of the season if the player is
               not picked up
            </li>
          </p>
          <p className="list-disc list-inside text-gray-200 leading-relaxed">
            <li>
               <strong>Option 3: - Cut Player</strong> A player that is dropped as a ‘cut’ player has the manager
               that cut them still saddled with the remainder of that player’s contract which hits as dead cap at
               the end of the year. A player that is picked up as a ‘cut’ player does not have to be signed by the
               team that picked them up to any sort of long-term deal at the end of the season. The contract they had
               previously with the former league manager is voided. A cut player is essentially able to be picked up
               the same as any non-contracted free agent on the waiver wire
            </li>
          </p>
        </div>
        
       {/* Trades and Cap Impact */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">Trades and Cap Impact</h2>
          <p className="text-gray-200 leading-relaxed">
            Every trade in Front Office Fantasy isn’t just about swapping players — it’s about managing seasons of
            cap. When you trade a contracted player, you also trade the contract seasons remaining. Teams can even
            include unused seasons or draft picks as trade pieces.
          </p>
          <p className="text-gray-200 leading-relaxed">
            💡 Example: Manager A trades Saquon Barkley (2 seasons left) and a 2027 1st-round pick to Manager B for
            Jaxon Smith-Njigba (3 seasons left). Manager A’s cap space decreases by 1 season, while Manager B’s
            increases by 1.
          </p>
        </div>

        {/* The Draft */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">The Draft</h2>
          <p className="text-gray-200 leading-relaxed">
            Each season begins with the <strong>Rookie Draft</strong>, where incoming rookies are available to sign.
            The default rookie draft will be 3 rounds.
          </p>
          <p className="text-gray-200 leading-relaxed">
            There’s also a <strong>Free Agent Draft</strong>, where you can pick from the remaining players (including
            any undrafted rookies) not currently under contract from the season before. This will default to 13 rounds
            (totaling 16 rounds between the two drafts) but can be increased or decreased based on league size.
          </p>
          <p className="text-gray-200 leading-relaxed">
            Managers can choose to make these drafts on completely separate days or do one draft with the first 3
            rounds being constricted to rookies and the following rounds being all other available players.
          </p>
        </div>

        {/* League Activity and Management */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">League Activity and Management</h2>
          <p className="text-gray-200 leading-relaxed">
            Stay connected through your Manager Dashboard, which shows standings, trade proposals, cap summaries, and
            league chat. Everything is built to simulate the drama and decision-making of running a real franchise —
            every week, every season.
          </p>
        </div>

        {/* Scoring and Matchups */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">Scoring and Matchups</h2>
          <p className="text-gray-200 leading-relaxed">
            Matchups and scoring work similarly to standard PPR leagues — points are earned based on player performance
            each week. The twist is that your roster stability and contract management are just as important as your
            weekly lineup. See your league settings to see specific scoring formats for your league.
          </p>
        </div>

        {/* FAQs */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-6">
          <h2 className="text-2xl font-semibold text-blue-300">Frequently Asked Questions</h2>
          <div className="space-y-4 text-gray-200">
            <p><strong>📅 What happens to unsigned players between seasons?</strong><br />
              At the end of the season, any players whose contracts have expired become free agents
              and enter the next Free Agent Draft. League managers cannot re-sign their expired
              players unless they use a franchise tag.
            </p>

            <p><strong>🧾 Can I trade rookie contracts or tagged players?</strong><br />
              Yes — any player under contract can be traded. The receiving manager assumes the 
              remaining seasons on that player’s deal.
            </p>

            <p><strong>💬 Can league managers negotiate contract extensions mid-season?</strong><br />
              No. All contract negotiations happen in the offseason. Once the season starts, 
              contracts are locked.
            </p>

            <p><strong>🧠 What happens if I run out of cap seasons?</strong><br />
              You can’t sign or acquire new contracted players until cap seasons are freed up 
              through expirations, drops, or trades.
            </p>

            <p><strong>📈 How does the Dead Cap system impact my flexibility?</strong><br />
              Dead Cap seasons still count toward your 10-season cap until the end of the current
              fantasy season. This keeps the strategy element high — every drop decision has
              long-term implications.
            </p>

            <p><strong>📜 How is Front Office Fantasy different from a Dynasty league?</strong><br />
              Dynasty leagues lock players onto rosters indefinitely, while Front Office Fantasy
              uses multi-season contracts to keep rosters evolving. It’s Dynasty without the stagnation
              — every offseason brings fresh movement, negotiations, and strategy.
            </p>
          </div>
        </div>

        {/* So Why Choose Front Office Fantasy */}
        <div className="bg-[#1a2634]/60 p-6 rounded-lg shadow-lg border border-gray-700 space-y-6">
          <h2 className="text-2xl font-semibold text-blue-300">So Why Choose Front Office Fantasy?</h2>
          <div className="space-y-4 text-gray-200">
            <p><strong>The Most Authentic Front-Office Simulation</strong><br />
              Experience the true weight of the headset. This isn&apos;t just about picking players;
              it&apos;s about resource management and legacy building. You aren&apos;t just a fantasy owner;
              you are a Franchise Architect navigating the same high-stakes contract decisions that define
              the NFL.
            </p>

            <p><strong>The &quot;Double-Draft&quot; Rush</strong><br />
              Why settle for one big day a year? This format delivers the best of both worlds:
              &quot;The Rookie Draft&quot; provides the high-upside scouting thrill of a Dynasty league. And the
              &quot;Free Agent Draft&quot; still gives the chaotic, high-energy, re-entry draft of a Redraft
              league. You get the scouting satisfaction of finding the next superstar and the tactical excitement
              of a fresh veteran pool every single summer.
            </p>

            <p><strong>A &quot;Trim the Fat&quot; Roster Strategy</strong><br />
              Say goodbye to the dynasty stagnation where managers hoard 3rd-stringers for years. Because seasons
              are a finite currency, every roster spot must earn its keep. This creates a high-turnover environment
              where the waiver wire stays electric and insurance players actually hit the market, keeping the player
              pool healthy and competitive.
            </p>

            <p><strong>Trade Markets that Never Sleep</strong><br />
              In this format, the trade block is the heartbeat of the league. Rebuilders can flip expiring superstar
              contracts for draft capital rather than losing them for nothing while contenders can hunt for
              &quot;Rent-a-Stars&quot; on final-year deals to secure a championship run. These natural contract cycles
              create a constant flow of deals that standard leagues simply can&apos;t replicate.
            </p>

            <p><strong>Integrity-Driven Trade Deadlines</strong><br />
              We’ve perfected the competitive balance. A strategic trade deadline ensures that while the market is active,
              it remains fair. No fire sales to playoff teams in Week 15—just calculated, mid-season moves that reward
              the best strategists without compromising league integrity.
            </p>

            <p><strong>A Year-Round Football Lifestyle</strong><br />
              The season doesn&apos;t end at the Super Bowl. While redraft leagues go dark, your franchise remains alive.
              Negotiate trades, swap rookie picks, and manage your contract cap throughout the spring. It provides the
              year-round engagement of Dynasty without the burden of a cluttered, 30-man roster.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}