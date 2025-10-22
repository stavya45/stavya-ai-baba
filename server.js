import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import path from "path";
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static(path.resolve(".")));

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
if(!OPENROUTER_API_KEY){
  console.warn("WARNING: OPENROUTER_API_KEY not set. Set it in .env or in your host's environment variables.");
}

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  if(!message) return res.status(400).json({ error: "Missing message" });

  try{
    const payload = {
      model: "google/gemini-2.0-flash-exp:free",
      messages: [{ role: "user", content: message }]
    };

    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    const json = await r.json();
    // attempt to find content safely
    const reply = (json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) || json.output?.[0]?.content || JSON.stringify(json);
    res.json({ reply });
  }catch(err){
    console.error("Chat error:", err);
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log(`Server running on port ${port}`));
