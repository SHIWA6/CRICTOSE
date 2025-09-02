// server.js
import express from "express";
import axios from "axios";
import * as cheerio from "cheerio";
import cors from "cors";

const app = express();
app.use(cors());

// Cricbuzz Live Scores Scraper
app.get("/api/matches", async (req, res) => {
  try {
    const url = "https://www.cricbuzz.com/cricket-match/live-scores";
    const { data } = await axios.get(url);

    const $ = cheerio.load(data);
    let matches = [];

    $(".cb-mtch-lst").each((i, el) => {
      const title = $(el).find(".cb-lv-scr-mtch-hdr").text().trim();
      const status = $(el).find(".cb-text-live, .cb-text-complete, .cb-text-preview").text().trim();

      const teams = [];
      $(el).find(".cb-hmscg-bat-txt").each((_, t) => {
        teams.push($(t).text().trim());
      });

      const scores = [];
      $(el).find(".cb-hmscg-bat-rw").each((_, s) => {
        scores.push($(s).text().trim());
      });

      if (title) {
        matches.push({ title, status, teams, scores });
      }
    });

    res.json({ matches });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Scraping failed" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
