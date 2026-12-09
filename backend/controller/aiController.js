import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

const AI_TIMEOUT_MS = 25000;

const askGemini = async (req, res, next) => {
  try {
    const { question } = req.body;
    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid question.",
      });
    }

    const normalizedQuestion = question.trim().normalize("NFC");

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("AI_TIMEOUT")), AI_TIMEOUT_MS)
    );

    const response = await Promise.race([
      ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: normalizedQuestion,
      }),
      timeoutPromise,
    ]);

    const ans = sanitizeOutput(response?.text || "").trim();
    if (!ans) {
      return res.status(502).json({
        success: false,
        message: "AI returned an empty response. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      ans,
    });
  } catch (error) {
    if (error.message === "AI_TIMEOUT") {
      return res.status(504).json({
        success: false,
        message: "AI request timed out. Please try again.",
      });
    }
    return next(error);
  }
};

export default askGemini;
