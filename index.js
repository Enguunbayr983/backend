import express from "express";
import { MENU } from "./menu.js";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Server working like a china");
});

app.get("/menu", (req, response) => {
  response.json(MENU);
});

app.get("/random", (req, res) => {
  const random = Math.floor(Math.random() * MENU.length);
  res.json(MENU[random]);
});

app.get("/count", (req, res) => {
  res.json({ count: MENU.length });
});

app.get("/names", (req, res) => {
  const names = MENU.map((menu) => menu.name);
  res.json(names);
});

app.get("/juice", (req, res) => {
  const juice = MENU.filter((menu) => menu.type === "drink");
  res.json(juice);
});

app.get("/popular", (req, res) => {
  const popular = MENU.filter((menu) => menu.popular === true);
  res.json(popular);
});

app.get("/cheap", (req, res) => {
  const cheap = MENU.filter((menu) => menu.price <= 5000);
  res.json(cheap);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server: http://localhost:${PORT}`);
});
