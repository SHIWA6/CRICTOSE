import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Appbar from "./Appbar";

export default function Scorecard() {
  const { id } = useParams(); // URL se match id
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMatch() {
      try {
        const apiKey = process.env.REACT_APP_API_KEY;
        const res = await fetch(
          `https://api.cricapi.com/v1/match_info?apikey=${apiKey}&id=${id}`
        );
        const data = await res.json();
        console.log("Match Info API:", data);

        if (data && data.data) {
          setMatch(data.data);
        }
      } catch (err) {
        console.error("Error fetching match:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMatch();
  }, [id]);

  if (loading) return <h2 className="p-4">Loading Scorecard...</h2>;
  if (!match) return <p>No match data available</p>;

  return (
<>
  {/* Main Match Card */}
  <div className="max-w-3xl mx-auto mt-10 p-8 rounded-3xl bg-white/10 backdrop-blur-lg shadow-2xl border border-white/20 text-white font-sans">
    
    {/* Title */}
    <h1 className="text-4xl font-extrabold mb-3 tracking-wide 
      bg-gradient-to-r from-green-300 via-teal-400 to-blue-500 
      bg-clip-text text-transparent">
      {match.name}
    </h1>

    {/* Venue + Date */}
    <p className="text-sm text-gray-300">{match.venue}</p>
    <p className="text-sm text-gray-400">{match.date}</p>
    <p className="mt-3 font-semibold text-green-200">Status: {match.status}</p>

    {/* Teams */}
    <div className="flex justify-between items-center mt-8">
      {match.teamInfo?.map((team) => (
        <div 
          key={team.shortname} 
          className="flex flex-col items-center transform transition-transform hover:scale-105"
        >
          <img
            src={team.img}
            alt={team.name}
            className="w-20 h-20 rounded-full border-4 border-white/50 shadow-lg"
          />
          <p className="mt-3 font-semibold text-lg">{team.name}</p>
        </div>
      ))}
    </div>

    {/* Score Section */}
    <div className="mt-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-inner">
      {match.score && match.score.length > 0 ? (
        match.score.map((s, index) => (
          <p key={index} className="mb-2 text-sm md:text-base font-medium text-gray-100">
            <span className="text-teal-300 font-bold">{s.inning}</span>: {s.r}/{s.w} in {s.o} overs
          </p>
        ))
      ) : (
        <p className="text-gray-400 italic text-center">No live score yet</p>
      )}
    </div>
  </div>

  {/* 🔥 Additional Cricket Sense Sections */}
  <div className="max-w-3xl mx-auto mt-12 space-y-10">

    {/* Key Players */}
    <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md">
      <h2 className="text-2xl font-bold text-green-300 mb-4">🌟 Key Players</h2>
      <div className="grid grid-cols-2 gap-4">
        {["Virat Kohli", "David Warner", "Jasprit Bumrah", "Pat Cummins"].map((player, i) => (
          <div key={i} className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
            <p className="font-semibold text-white">{player}</p>
            <p className="text-sm text-gray-400">Recent Performance: ⭐⭐⭐⭐</p>
          </div>
        ))}
      </div>
    </div>

    {/* Match Stats */}
    <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-800/40 to-green-900/40 border border-white/10 backdrop-blur-md shadow-lg">
      <h2 className="text-2xl font-bold text-teal-300 mb-4">📊 Match Stats</h2>
      <ul className="space-y-2 text-gray-200 text-sm">
        <li>🏏 Runs Scored: 326</li>
        <li>🎯 Wickets Taken: 8</li>
        <li>💥 Sixes: 14</li>
        <li>🔥 Fours: 22</li>
      </ul>
    </div>

    {/* Commentary */}
    <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-inner">
      <h2 className="text-2xl flex flex-row items-center justify-center font-bold text-blue-300 mb-4">🎙️ Live Links to watch the Game</h2>
      <div className="space-y-2 text-sm text-gray-300 max-h-40 overflow-y-auto">
        <a href="https://faancode.pages.dev/" target="_blank" rel="noreferrer" className="text-xl text-black font-bold flex flex-row items-center justify-center hover:text-2xl "> Watch Live</a>
      </div>
    </div>

    {/* Upcoming Matches */}
    <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md">
      <h2 className="text-2xl font-bold text-yellow-300 mb-4">📅 Upcoming Matches</h2>
      <div className="space-y-3">
        <p>🇮🇳 India vs 🇵🇰 Pakistan — 10th Sept, Delhi</p>
        <p>🇦🇺 Australia vs 🏴 England — 15th Sept, Sydney</p>
        <p>🇿🇦 South Africa vs 🇳🇿 New Zealand — 18th Sept, Cape Town</p>
      </div>
    </div>

  </div>
</>

  );
}
