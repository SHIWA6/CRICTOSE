import express from "express";
import cors from "cors";
import { exec } from "child_process";

const app = express();
app.use(cors());

app.get("/api/espn", (req, res) => {
  exec("python espn_scraper.py", (error, stdout, stderr) => {
    if (error) {
      return res.status(500).send({ error: error.message });
    }
    try {
      const data = JSON.parse(stdout);
      res.json(data);
    } catch (e) {
      res.status(500).send({ error: "Failed to parse Python output" });
    }
  });
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
