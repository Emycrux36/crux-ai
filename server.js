const express = require("express");
const OpenAI = require("openai");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  const message = req.body.message;

  if (!process.env.OPENAI_API_KEY) {
    return res.json({
      reply: "Hello! I'm CRUX. My AI brain is waiting to be connected."
    });
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "You are CRUX, your friendly personal AI assistant.",
      input: message
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    res.status(500).json({ error: "CRUX encountered an error." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("CRUX is running!"));
