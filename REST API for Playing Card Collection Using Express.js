// REST API for Playing Card Collection using Express.js

import express from "express";
import bodyParser from "body-parser";
import { v4 as uuidv4 } from "uuid";

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// In-memory card collection
let cards = [
  { id: uuidv4(), name: "Ace of Spades", suit: "Spades", value: "Ace" },
  { id: uuidv4(), name: "King of Hearts", suit: "Hearts", value: "King" },
];

// 🟢 Home route
app.get("/", (req, res) => {
  res.send("🎴 Welcome to the Playing Card Collection API!");
});

// 🟩 Get all cards
app.get("/api/cards", (req, res) => {
  res.json(cards);
});

// 🟨 Get a single card by ID
app.get("/api/cards/:id", (req, res) => {
  const card = cards.find((c) => c.id === req.params.id);
  if (!card) return res.status(404).json({ message: "Card not found" });
  res.json(card);
});

// 🟦 Add a new card
app.post("/api/cards", (req, res) => {
  const { name, suit, value } = req.body;

  if (!name || !suit || !value) {
    return res.status(400).json({ message: "Please provide name, suit, and value" });
  }

  const newCard = { id: uuidv4(), name, suit, value };
  cards.push(newCard);
  res.status(201).json({ message: "Card added successfully", card: newCard });
});

// 🟧 Update a card by ID
app.put("/api/cards/:id", (req, res) => {
  const { name, suit, value } = req.body;
  const card = cards.find((c) => c.id === req.params.id);

  if (!card) return res.status(404).json({ message: "Card not found" });

  card.name = name || card.name;
  card.suit = suit || card.suit;
  card.value = value || card.value;

  res.json({ message: "Card updated successfully", card });
});

// 🟥 Delete a card by ID
app.delete("/api/cards/:id", (req, res) => {
  const index = cards.findIndex((c) => c.id === req.params.id);

  if (index === -1) return res.status(404).json({ message: "Card not found" });

  const deleted = cards.splice(index, 1);
  res.json({ message: "Card deleted successfully", deleted });
});

// 🚀 Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
