const Trending = require("../models/Trending");

async function recordKeyword(req, res) {
  const { keyword } = req.body;
  if (!keyword?.trim()) return res.status(400).json({ error: "No keyword" });
  try {
    await Trending.findOneAndUpdate(
      { keyword: keyword.toLowerCase() },
      { $inc: { count: 1 }, updatedAt: Date.now() },
      { upsert: true },
    );
    res.json({ message: "Trending updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getTopKeywords(req, res) {
  try {
    const trending = await Trending.find().sort({ count: -1 }).limit(10);
    res.json(trending.map((t) => t.keyword));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { recordKeyword, getTopKeywords };
