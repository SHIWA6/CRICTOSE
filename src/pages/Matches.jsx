import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMatches() {
      try {
        const apiKey = process.env.REACT_APP_API_KEY;
        const res = await fetch(
          `https://api.cricapi.com/v1/currentMatches?apikey=${apiKey}&offset=0`
        );
        const data = await res.json();
        console.log("Matches API:", data);

        if (data && data.data) {
          setMatches(data.data);
        }
      } catch (err) {
        console.error("Error fetching matches:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMatches();
  }, []);

  if (loading) return <h2 className="p-4 text-[20px] flex flex-row justify-center items-center py-32">Loading matches...</h2>;

  return (
  <div className="relative min-h-screen p-8 max-w-6xl mx-auto font-sans">

  {/* 🔥 Background Gradient */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-green-900 via-emerald-800 to-black" />

  {/* 🌟 Glow Overlay */}
  <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,255,128,0.15),transparent)]" />

  {/* 🏏 Hero Section */}
  <div className="text-center mb-12">
    <h1 className="text-5xl font-extrabold tracking-tight 
      bg-gradient-to-r from-green-300 via-emerald-400 to-teal-500 
      bg-clip-text text-transparent drop-shadow-lg">
      Live & Upcoming Matches
    </h1>
    <p className="mt-3 text-gray-300 text-lg">Catch every ball, every boundary — live & blazing fast ⚡️</p>
  </div>

  {/* ✅ Matches List */}
  <div className="grid gap-6">
    {matches.map((m) => (
      <Link
        key={m.id}
        to={`/scorecard/${m.id}`}
        className="block p-6 rounded-2xl 
          bg-white/10 backdrop-blur-lg 
          border border-white/20 shadow-lg 
          hover:shadow-2xl hover:scale-[1.02] 
          transition-transform duration-300 ease-out"
      >
        <h2 className="font-bold text-2xl text-green-200 mb-1">{m.name}</h2>
        <p className="text-sm text-gray-200">{m.venue}</p>
        <p className="text-sm text-gray-400">{m.date}</p>
        <p className="mt-2 text-sm font-medium text-teal-300">
          Status: <span className="text-white">{m.status}</span>
        </p>
      </Link>
    ))}
  </div>

  {/* 📰 Featured News Section */}
  <div className="mt-16">
    <h2 className="text-3xl font-bold text-white mb-6">🏆 Featured Highlights</h2>
    <div className="grid md:grid-cols-3 gap-6">
      {[1,2,3].map((i) => (
        <div key={i} className="p-6 rounded-2xl 
          bg-gradient-to-br from-emerald-700/40 to-green-900/40 
          border border-white/10 backdrop-blur-md 
          hover:shadow-xl hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-green-200 mb-2">Big Match {i}</h3>
          <p className="text-sm text-gray-300">
            India vs Australia thriller — highlights, records & more...
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* 📊 Rankings Section */}
  <div className="mt-16">
    <h2 className="text-3xl font-bold text-white mb-6">🌍 Team Rankings</h2>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md">
        <h3 className="text-xl font-semibold text-teal-300 mb-3">ODI Rankings</h3>
        <ul className="space-y-2 text-gray-200 text-sm">
          <li>1. India 🇮🇳</li>
          <li>2. Australia 🇦🇺</li>
          <li>3. England 🏴</li>
        </ul>
      </div>
      <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md">
        <h3 className="text-xl font-semibold text-green-300 mb-3">T20 Rankings</h3>
        <ul className="space-y-2 text-gray-200 text-sm">
          <li>1. India 🇮🇳</li>
          <li>2. Pakistan 🇵🇰</li>
          <li>3. New Zealand 🇳🇿</li>
        </ul>
      </div>
    </div>
  </div>

</div>

  );
}

