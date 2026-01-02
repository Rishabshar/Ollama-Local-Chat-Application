import React, { useState, useRef, useEffect } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [responses, setResponses] = useState([]); // store conversation history
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [responses]);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    const userMessage = { role: "user", content: prompt };
    setResponses((prev) => [...prev, userMessage]);
    setLoading(true);
    setPrompt("");

    try {
      const res = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-oss:120b-cloud",
          messages: [{ role: "user", content: prompt }],
          stream: false,
        }),
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      const aiMessage = { role: "ai", content: data.message?.content || "No response received." };
      setResponses((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage = { role: "ai", content: "❌ Failed to connect to Ollama." };
      setResponses((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const clearChat = () => {
    setResponses([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-[90vh] bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="text-3xl">💬</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Ollama Chat</h1>
              <p className="text-purple-100 text-sm">Powered by Local AI</p>
            </div>
          </div>
          {responses.length > 0 && (
            <button
              onClick={clearChat}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all duration-300 text-sm font-medium backdrop-blur-sm"
            >
              Clear Chat
            </button>
          )}
        </div>

        {/* Chat Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {responses.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-white/60">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4 animate-pulse">
                <span className="text-4xl">🤖</span>
              </div>
              <h2 className="text-2xl font-semibold mb-2">Start a Conversation</h2>
              <p className="text-center max-w-md">Ask me anything! I'm powered by Ollama running locally on your machine.</p>
            </div>
          ) : (
            <>
              {responses.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-4 ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                        : "bg-white/10 backdrop-blur-md text-white border border-white/20"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-xl">
                        {msg.role === "user" ? "👤" : "🤖"}
                      </span>
                      <p className="whitespace-pre-wrap break-words leading-relaxed">
                        {msg.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start animate-fadeIn">
                  <div className="bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl p-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🤖</span>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                        <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white/5 backdrop-blur-xl border-t border-white/10">
          <div className="flex gap-3">
            <textarea
              rows="2"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message... (Press Enter to send)"
              className="flex-1 bg-white/10 backdrop-blur-md text-white placeholder-white/50 rounded-2xl px-5 py-3 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all duration-300"
            />
            <button
              onClick={handleSubmit}
              disabled={loading || !prompt.trim()}
              className={`px-8 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                loading || !prompt.trim()
                  ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105 active:scale-95"
              }`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Thinking
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Send
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
