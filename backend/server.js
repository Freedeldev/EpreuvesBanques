const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

require("dotenv").config();
console.log("URI =", process.env.MONGO_URI);

const app = express();

app.use(cors());
app.use(express.json());

//  Connexion MongoDB
const client = new MongoClient(process.env.MONGO_URI, {
  tls: true,
  tlsInsecure: false
});

async function connectDB() {
  let retries = 3;
  while (retries > 0) {
    try {
      await client.connect();
      console.log("MongoDB connecté");
      return;
    } catch (error) {
      retries--;
      console.error(`Tentative échouée (${retries} restantes):`, error.message);
      if (retries > 0) {
        await new Promise(resolve => setTimeout(resolve, 3000));
      }
    }
  }
  console.error("Impossible de se connecter à MongoDB");
}
connectDB();



//  Route test
app.get("/", (req, res) => {
  res.send("API Banque d'épreuves fonctionne !");
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(" Serveur lancé sur port " + PORT);
});
