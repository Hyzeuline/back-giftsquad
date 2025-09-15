const express = require("express"); // import du package express
const app = express(); // création du serveur
const mongoose = require("mongoose"); // import mongoose

app.use(express.json());

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/giftsquad";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const eventRoutes = require("./routes/eventRoutes");
app.use(eventRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Bienvenu sur giftsquad" });
});

app.all(/.*/, function (req, res) {
  res.json({ message: "Page not found" });
});

app.listen(3000, () => {
  // Mon serveur va écouter le port 3000
  console.log("Server has started");
});
