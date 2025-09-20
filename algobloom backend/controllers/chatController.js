import { getOpenAIResponse } from "../services/openaiService.js";

export const handleChat = async (req, res) => {
  try {
    const { messages } = req.body;
    const aiResponse = await getOpenAIResponse(messages);
    res.json({ reply: aiResponse });
  } catch (error) {
    res.status(500).json({ error: "Chat request failed", details: error.message });
  }
};
