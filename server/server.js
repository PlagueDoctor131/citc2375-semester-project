const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

const items = [
  {
    id: 1,
    name: "Thee Sacred Souls: Tiny Desk Set",
    artist: "Thee Sacred Souls",
    genre: "Soul/R&B",
    category: "Tiny Desk Set",
    images: ["/images/thee-sacred-souls.jpg"],
    description: "Thee Sacred Souls are a soul/R&B band with a mix of soul, R&B, and funk.",
    favorite: false
  },
  {
    id: 2,
    name: "Ca7riel and Paco Amoroso: Tiny Desk Set",
    artist: "Ca7riel and Paco Amoroso",
    genre: "Indie/Alternative",
    category: "Tiny Desk Set",
    images: ["/images/ca7riel-paco-amoroso.jpg"],
    description: "An indie/alternative duo known for unique sound and creative live performances.",
    favorite: false
  },
  {
    id: 3,
    name: "08 Jetta: A Kai Banks Joint",
    artist: "Kai Banks",
    genre: "Jazz Rap",
    category: "Albums",
    images: ["/images/08-jetta.jpg"],
    description: "Kai Banks' debut album, showcasing a blend of jazz and rap.",
    favorite: false
  },
  {
    id: 4,
    name: "Dr. Aftershave And The Mixed Pickles",
    artist: "Missus Beastly",
    genre: "Jazz-Rock",
    category: "Albums",
    images: ["/images/dr_aftershave.png"],
    description: "A psychedelic jazz-rock album from Missus Beastly.",
    favorite: false
  },
  {
    id: 5,
    name: "Oṃ Maṇi Padme Hūṃ, part II",
    artist: "Chris Christodoulou",
    genre: "Prog Rock",
    category: "Video Games",
    images: ["/images/om_mani.png"],
    description: "A prog rock composition for the Risk of Rain series.",
    favorite: false
  },
  {
    id: 6,
    name: "The Rain Formerly Known As Purple",
    artist: "Chris Christodoulou",
    genre: "Prog Rock",
    category: "Video Games",
    images: ["/images/formerly_purple.png"],
    description: "A progressive rock composition inspired by Risk of Rain and Prince.",
    favorite: false
  }
];

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api/items", (req, res) => {
  res.status(200).json(items);
});

app.get("/api/items/:id", (req, res) => {
  const item = items.find((entry) => entry.id === Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }
  return res.status(200).json(item);
});

app.post("/api/items", (req, res) => {
  const nextId = items.length
    ? Math.max(...items.map((item) => item.id)) + 1
    : 1;
  const newItem = {
    id: nextId,
    name: req.body.name,
    artist: req.body.artist,
    genre: req.body.genre,
    category: req.body.category,
    images: req.body.images || [req.body.image].filter(Boolean),
    description: req.body.description,
    favorite: false
  };

  items.push(newItem);
  return res.status(201).json(newItem);
});

app.put("/api/items/:id", (req, res) => {
  const index = items.findIndex(
    (entry) => entry.id === Number(req.params.id),
  );
  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  items[index] = {
    ...items[index],
    ...req.body,
    id: items[index].id
  };
  return res.status(200).json(items[index]);
});

app.delete("/api/items/:id", (req, res) => {
  const index = items.findIndex(
    (entry) => entry.id === Number(req.params.id),
  );
  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  items.splice(index, 1);
  return res.status(200).json({ message: "Item deleted" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API listening on port ${PORT}`);
});
