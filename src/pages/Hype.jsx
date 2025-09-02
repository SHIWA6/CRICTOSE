// Hype.jsx
import React, { useEffect, useState } from "react";

export default function Hype() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/matches")
      .then((res) => res.json())
      .then((data) => {
        setMatches(data.matches || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center text-lg">Loading live matches...</p>;

  return (
    <div className="min-h-screen bg-green-200 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Live Cricket Scores</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((match, i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-xl font-semibold mb-2">{match.title}</h2>
            <p className="text-sm text-gray-600 mb-2">{match.status}</p>
            {match.teams.map((team, idx) => (
              <p key={idx} className="font-medium">
                {team} {match.scores[idx] ? ` - ${match.scores[idx]}` : ""}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
