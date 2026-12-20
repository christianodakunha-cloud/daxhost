// ============================================================
//  Dax Host — Express + EJS server
//  Run it with:  npm install   then   npm start
//  Then open:    http://localhost:3000
// ============================================================

const express = require("express");
const path = require("path");
const data = require("./data/host");

const app = express();
const PORT = process.env.PORT || 3000;

// Pages are EJS templates inside the views/ folder
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve CSS from the public/ folder
app.use(express.static(path.join(__dirname, "public")));

// ---------- Routes ----------

// Home: the whole Dax Host platform on one scrolling page
app.get("/", (req, res) => {
  res.render("index", { title: "Dax Host", ...data });
});

// Simple health check (Render and uptime tools can ping this)
app.get("/health", (req, res) => {
  res.json({ ok: true, app: "dax-host" });
});

// ---------- 404: page not found ----------
app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found — Dax Host", sections: data.sections });
});

app.listen(PORT, () => {
  console.log(`✅ Dax Host is running at http://localhost:${PORT}`);
});
