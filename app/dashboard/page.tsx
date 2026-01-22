/**
 * © 2026 Seth Jackson. All rights reserved.
 *
 * This code and its associated assets constitute proprietary intellectual property
 * owned by Seth Jackson. Unauthorized reproduction, distribution, or use of this
 * software or its design concepts is strictly prohibited.
 *
 * For permissions or licensing inquiries, contact: [seth.jackson734@gmail.com]
 */

import Logo from "../../components/Logo";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900 p-8">
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <Logo />
        <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Logout
        </button>
      </div>

      <section>
        <h1 className="text-3xl font-bold mb-4">Manager Dashboard</h1>
        <p className="text-gray-600 mb-8">
          View your roster, manage contracts, and explore trade options.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-4 border rounded shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Team Roster</h2>
            <p className="text-gray-500">List of players and current contracts will appear here.</p>
          </div>

          <div className="p-4 border rounded shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Trade Center</h2>
            <p className="text-gray-500">Propose and review trades here.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
