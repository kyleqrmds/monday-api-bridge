// /api/monday.js
export default async function handler(req, res) {
  try {
    const { query, variables } = req.body;

    if (!process.env.MONDAY_API_KEY) {
      return res.status(500).json({ error: "Missing API Key" });
    }

    const response = await fetch("https://api.monday.com/v2", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: process.env.MONDAY_API_KEY
      },
      body: JSON.stringify({ query, variables })
    });

    const data = await response.json();

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.toString() });
  }
}
