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
    
    <div className="max-w-2xl mx-auto mt-6 p-6 rounded-2xl shadow-lg bg-green-900 text-white"> 
      <h1 className="text-xl font-bold mb-2">{match.name}</h1>
      <p className="text-sm text-gray-300">{match.venue}</p>
      <p className="text-sm text-gray-400">{match.date}</p>
      <p className="mt-2">Status: {match.status}</p>

      <div className="flex justify-between items-center mt-6">
        {match.teamInfo?.map((team) => (
          <div key={team.shortname} className="flex flex-col items-center">
            <img
              src={team.img}
              alt={team.name}
              className="w-16 h-16 rounded-full border-2 border-white"
            />
            <p className="mt-2 font-semibold">{team.name}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-green-800 rounded-lg">
        {match.score && match.score.length > 0 ? (
          match.score.map((s, index) => (
            <p key={index}>
              <b>{s.inning}</b>: {s.r}/{s.w} in {s.o} overs
            </p>
          ))
        ) : (
          <p>No live score yet</p>
        )}
      </div>
    </div> </>
  );
}
