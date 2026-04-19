const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname, "../Frontend")));

app.get("/route", (req, res) => {
  const src = req.query.src;
  const dest = req.query.dest;

  if (src === undefined || dest === undefined) {
    return res.status(400).json({ error: "Source or Destination missing" });
  }

  exec(`dijkstra.exe ${src} ${dest}`, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ error: "C Program Error" });
    }

    res.json({ distance: stdout.trim() });
  });
});

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
