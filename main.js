const express = require("express");
const Groq = require("groq-sdk");

const app = express();
const port = 3000;

const api_key = process.env.GROQ_API_KEY || "YOUR_GROQ_API_KEY_HERE";
const groq = new Groq({ apiKey: api_key });

app.get("/getTags", async (req, res) => {
  const sentence = req.query.sentence;

  if (!sentence) {
    return res.status(400).send("Sentence query parameter is required");
  }

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `I'll give you a sentence, generate around 20 tags out of it(tags from sentence and also the related domains and subjects in real life, like "suggestions based on your tags") and send me just the tags values with comma separated. Don't send anything else and don't format the response. Here is the sentence: ${sentence}`,
        },
      ],
      model: "llama3-8b-8192",
    });

    const tags = completion.choices[0]?.message?.content || "";
    res.send(tags);
  } catch (error) {
    console.error("Error generating tags:", error);
    res.status(500).send("Error generating tags");
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
