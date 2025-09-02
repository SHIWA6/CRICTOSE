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

  if (loading) return <h2 className="p-4">Loading matches...</h2>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Live & Upcoming Matches</h1>
      <div className="grid gap-4">
        {matches.map((m) => (
          <Link
            key={m.id}
            to={`/scorecard/${m.id}`}
            className="block p-4 rounded-xl shadow-md bg-green-900 text-white hover:bg-green-800 transition"
          >
            <h2 className="font-semibold">{m.name}</h2>
            <p className="text-sm text-gray-300">{m.venue}</p>
            <p className="text-sm text-gray-400">{m.date}</p>
            <p>Status: {m.status}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
