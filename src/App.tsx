import { useState } from "react";
import OpenAI from "openai";
import { Send, Trash2, Bot, User } from "lucide-react";
import "./App.css";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if API key is configured
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

  if (!apiKey || apiKey === "your_openai_api_key_here") {
    console.error(
      "OpenAI API key not configured. Please set VITE_OPENAI_API_KEY in your .env file"
    );
  }

  // Only create OpenAI instance if API key is available
  const openai =
    apiKey && apiKey !== "your_openai_api_key_here"
      ? new OpenAI({
          apiKey: apiKey,
          dangerouslyAllowBrowser: true,
        })
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Check if API key is properly configured
    if (!openai) {
      setError(
        "OpenAI API key not configured. Please set VITE_OPENAI_API_KEY in your .env file"
      );
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          ...messages.map((msg) => ({ role: msg.role, content: msg.content })),
          { role: "user", content: userMessage.content },
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          completion.choices[0].message.content || "No response received",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>AI Chat Assistant</h1>
        <p>Ask me anything and I'll help you out!</p>
      </header>

      <main className="app-main">
        <div className="chat-container">
          <div className="messages">
            {messages.length === 0 ? (
              <div className="empty-state">
                <Bot size={48} />
                <p>Start a conversation by typing a message below</p>
              </div>
            ) : (
              messages.map((message) => (
                <div key={message.id} className={`message ${message.role}`}>
                  <div className="message-avatar">
                    {message.role === "user" ? (
                      <User size={20} />
                    ) : (
                      <Bot size={20} />
                    )}
                  </div>
                  <div className="message-content">
                    <div className="message-text">{message.content}</div>
                    <div className="message-time">
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))
            )}

            {isLoading && (
              <div className="message assistant">
                <div className="message-avatar">
                  <Bot size={20} />
                </div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="error-message">
              <p>Error: {error}</p>
            </div>
          )}

          {!openai && (
            <div className="error-message">
              <p>
                ⚠️ OpenAI API key not configured. Please create a .env file with
                your VITE_OPENAI_API_KEY
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="input-form">
            <div className="input-container">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message here..."
                disabled={isLoading}
                className="message-input"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="send-button"
              >
                <Send size={20} />
              </button>
            </div>
          </form>

          {messages.length > 0 && (
            <button onClick={handleClear} className="clear-button">
              <Trash2 size={16} />
              Clear Chat
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
