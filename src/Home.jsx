import React, { useState } from "react";



import hype from "./assets/image 3.png"
import scorecardLogo from "./assets/image 4.png"
import liveLogo from "./assets/image 5.png"

import Shower from "./component/Shower"
import { Link } from "react-router-dom";


import AUS from "./assets/Rectangle 5.png"
import ENG from "./assets/Rectangle 4.png"
import Appbar from "./pages/Appbar";




function Home() { 


  const [isLoading, setIsloading] = useState(false);
 const LIVE = () => {
  setIsloading(true);
  setTimeout(()=> {
    setIsloading(false);
    window.open("https://cricxbig.pages.dev/?id=fox", "_blank");
  }, 1000 );
    
  };




  return (
  <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#0b1f12] via-[#0c2518] to-black font-sans">

    {/* Dynamic background glows */}
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
    </div>

    {/* Sticky app bar area */}
    <div className="sticky top-0 z-30 backdrop-blur-xl bg-black/20 border-b border-white/10">
      <Appbar />
    </div>


    {/* Header tabs (Live / Results / Schedule / Rankings) */}
    <div className="mx-auto mt-6 max-w-6xl px-4 py-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <span className="inline-flex items-center justify-center rounded-2xl bg-white/5 px-5 py-3 text-lg font-bold text-emerald-300 ring-1 ring-white/10 shadow-lg backdrop-blur-md">LIVE</span>
        <span className="inline-flex items-center justify-center rounded-2xl bg-white/5 px-5 py-3 text-lg font-bold text-red-400 ring-1 ring-white/10 shadow-lg backdrop-blur-md">RESULTS</span>
        <span className="inline-flex items-center justify-center rounded-2xl bg-white/5 px-5 py-3 text-lg font-bold text-lime-300 ring-1 ring-white/10 shadow-lg backdrop-blur-md">SCHEDULE</span>
        <span className="inline-flex items-center justify-center rounded-2xl bg-white/5 px-5 py-3 text-lg font-bold text-indigo-300 ring-1 ring-white/10 shadow-lg backdrop-blur-md">RANKINGS</span>
      </div>
    </div>

    {/* Hero / Featured Match card */}
    <div className="mx-auto max-w-6xl px-4">
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-2xl">
        {/* subtle gradient edge */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <h1 className="bg-gradient-to-r justify-center items-center flex from-green-300 via-teal-300 to-cyan-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
          THE ASHESH (SPECIAL ADDITION)
        </h1>
        <p className="mt-1 text-sm justify-center items-center flex text-gray-300"> • Red Ball Classic</p>

        {/* match core area */}
        <div className="mt-6 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          {/* AUS */}
          <div className="flex flex-col items-center">
            <img
              src={AUS}
              alt="AUS"
              className="h-40 w-full max-w-sm rounded-2xl object-cover shadow-xl ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1"
            />
            <p className="mt-3 text-xl font-semibold text-white">Australia</p>
          </div>

          {/* VS bubble */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/30 to-teal-500/20 text-3xl font-black text-white shadow-[0_0_40px_rgba(16,185,129,0.25)] ring-1 ring-white/20 backdrop-blur-md">
            VS
          </div>

          {/* ENG */}
          <div className="flex flex-col items-center">
            <img
              src={ENG}
              alt="ENG"
              className="h-40 w-full max-w-sm rounded-2xl object-cover shadow-xl ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1"
            />
            <p className="mt-3 text-xl font-semibold text-white">England</p>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={LIVE}
            className="group relative inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 px-7 py-3 text-lg font-extrabold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-rose-300"
          >
            <img src={liveLogo} alt="Live" className="h-6 w-6" />
            LIVE
            <span className="absolute inset-0 -z-10 rounded-2xl bg-white/10 blur-0 transition-all duration-300 group-hover:blur-sm" />
          </button>

          <Link
            to="/Scorecard"
            className="relative inline-flex items-center gap-2 rounded-2xl bg-white/10 px-7 py-3 text-lg font-extrabold text-white shadow-xl ring-1 ring-white/20 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/15"
          >
            <img src={scorecardLogo} alt="Scorecard" className="h-6 w-6" />
            SCORECARD
          </Link>

          <Link
            to="/Hype"
            className="relative inline-flex items-center gap-2 rounded-2xl bg-white/10 px-7 py-3 text-lg font-extrabold text-white shadow-xl ring-1 ring-white/20 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/15"
          >
            <img src={hype} alt="Hype" className="h-6 w-6 rounded-full" />
            HYPE
          </Link>
        </div>

        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-black/40 backdrop-blur-sm">
            <Shower />
          </div>
        )}
      </div>
    </div>

    {/* Cricket Sense Sections */}
    <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 px-4 lg:grid-cols-3">

      {/* Quick Stats */}
      <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl backdrop-blur-xl">
        <h3 className="mb-4 bg-gradient-to-r from-teal-300 to-emerald-300 bg-clip-text text-2xl font-bold text-transparent">
          Quick Match Stats
        </h3>
        <ul className="space-y-2 text-sm text-gray-200">
          <li>🏏 Projected Score: <span className="font-semibold text-white">320–340</span></li>
          <li>🎯 Avg RR: <span className="font-semibold text-white">4.2</span></li>
          <li>🌤️ Conditions: <span className="font-semibold text-white">Humid, Mild Swing, Bouncy</span></li>
          <li>🟩 Pitch: <span className="font-semibold text-white">Green top, pace-friendly</span></li>
        </ul>
      </div>

      {/* Trending / Headlines */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-900/40 to-green-800/30 p-6 shadow-xl backdrop-blur-xl">
        <h3 className="mb-4 text-2xl font-bold text-emerald-300">Trending</h3>
        <div className="space-y-3 text-sm text-gray-200">
          <p>🔥 Smith vs Cummins nets drama — form watch</p>
          <p>📈 Smith’s average in Aus since 2013: <span className="font-semibold text-white">98.2</span></p>
          <p>🧠 Tactical: Early short ball plan to Root expected</p>
        </div>
      </div>

      {/* Mini Rankings */}
      <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl backdrop-blur-xl">
        <h3 className="mb-4 text-2xl font-bold text-cyan-300">ICC Rankings (Top 3)</h3>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-200">
          <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <p className="font-semibold text-white">Test</p>
            <p>1. IND</p><p>2. AUS</p><p>3. SA</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <p className="font-semibold text-white">T20I</p>
            <p>1. IND</p><p>2. AUS</p><p>3. NZ</p>
          </div>
        </div>
      </div>
    </div>

    {/* Upcoming Schedule */}
    <div className="mx-auto mt-10 max-w-6xl px-4">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
        <div className="border-b border-white/10 bg-gradient-to-r from-white/10 to-white/0 px-6 py-4">
          <h3 className="bg-gradient-to-r from-lime-300 to-emerald-300 bg-clip-text text-2xl font-extrabold text-transparent">
            Upcoming Schedule
          </h3>
        </div>
        <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "IND vs PAK", d: "Sep 12 • Dubai" },
            { t: "AUS vs ENG", d: "Sep 15 • Australia" },
            { t: "SA vs Eng", d: "Sep 18 • LONDON" },
          ].map((e, i) => (
            <div
              key={i}
              className="group rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition-all hover:scale-[1.02] hover:bg-white/10"
            >
              <p className="text-lg font-bold text-white">{e.t}</p>
              <p className="text-sm text-gray-300">{e.d}</p>
              <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <Link
                to="/Scorecard"
                className="mt-3 inline-block text-sm font-semibold text-emerald-300 hover:text-emerald-200"
              >
                View details →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Footer-ish ribbon */}
    <div className="mx-auto my-12 max-w-6xl px-4">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-700/20 via-transparent to-teal-600/20 p-6 text-center text-sm text-gray-300 shadow-xl backdrop-blur-xl">
        Built for cricket lovers • Live, results, schedule & rankings — all in one glam UI 🏏
      </div>
    </div>

  </div>
);

}

export default Home;

