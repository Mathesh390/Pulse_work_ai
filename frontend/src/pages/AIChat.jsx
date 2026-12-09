import { useState } from "react";
import { Sparkles, Send, Trash2, AlertCircle, Bot, User } from "lucide-react";
import { askAI } from "../services/StudentApi";

const samplePrompts = [
  "Summarize study tips for computer science students",
  "மாணவர்களுக்கு நேர மேலாண்மை குறிப்புகள் கொடுங்கள்",
  "Explain React hooks in simple Tamil and English",
];

const AIChat = () => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAskAI = async (e) => {
    if (e) e.preventDefault();
    const trimmed = question.trim().normalize("NFC");
    if (!trimmed || loading) return;

    setError("");
    setLoading(true);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setQuestion("");

    try {
      const data = await askAI({ question: trimmed });
      setMessages((prev) => [...prev, { role: "assistant", text: data.ans }]);
    } catch (err) {
      setError(err.message || "Failed to get AI response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-indigo-600" />
            Gemini AI Assistant
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Ask questions in English, Tamil (தமிழ்), or mixed Tamil-English.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setError("");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer self-start"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Chat
          </button>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden flex flex-col min-h-[420px]">
        <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[520px]">
          {messages.length === 0 ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">
                  How can I help you today?
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Try one of these prompts or type your own question below.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {samplePrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setQuestion(prompt)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.role === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                <Bot className="h-4 w-4 animate-pulse" />
              </div>
              <span>Thinking...</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <form
          onSubmit={handleAskAI}
          className="border-t border-slate-200 bg-slate-50 p-4 flex items-center gap-3"
        >
          <input
            type="text"
            placeholder="Ask anything in English or தமிழ்..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={loading}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>{loading ? "Sending..." : "Ask AI"}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIChat;
