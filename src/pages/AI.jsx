import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Send, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

const API_URL = "http://localhost:3001/api/chat";

function AI() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hei, ihana kun tulit! Olen Miette, oma pieni ruoka-apurisi. Mitä tänään kokattaisiin?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  async function sendMessage(e) {
    e.preventDefault();

    const text = input.trim();

    if (!text || loading) return;

    const updatedMessages = [
      ...messages,
      {
        role: "user",
        content: text
      }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages.map(message => ({
            role: message.role === "assistant" ? "model" : "user",
            content: message.content
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Miette ei pystynyt vastaamaan."
        );
      }

      setMessages(previous => [
        ...previous,
        {
          role: "assistant",
          content: data.reply
        }
      ]);
    } catch (err) {
      console.error("Miette AI:", err);
      setError(
        "Yhteys Miette-apuriin epäonnistui. Tarkista, että backend on käynnissä."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="ai-page">
      <div className="open-magazine ai-magazine">

        {/* VASEN SIVU */}
        <section className="magazine-left ai-left">

          <p className="ai-label">MIETTE AI</p>

          <div className="ai-left-center">
            <h1 className="ai-title">Miette</h1>

            <p className="ai-subtitle">
              your little kitchen companion
            </p>

            <Sparkles
              size={22}
              strokeWidth={1}
              color="#A88B70"
            />
          </div>

          <p className="magazine-page-number">07</p>
        </section>

        {/* OIKEA SIVU */}
        <section className="magazine-right ai-right">

          <div className="ai-chat">

            <div className="ai-chat-heading">
              <p>YOUR PERSONAL FOOD ASSISTANT</p>

              <h2>What shall we cook today?</h2>
            </div>

            <div
              className="ai-messages"
              aria-live="polite"
              aria-label="Conversation"
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`ai-message ${
                    message.role === "user"
                      ? "ai-user-message"
                      : "ai-assistant-message"
                  }`}
                >
                  <span className="ai-message-label">
                    {message.role === "user" ? "YOU" : "MIETTE"}
                  </span>

                 <ReactMarkdown>{message.content}</ReactMarkdown>
                </div>
              ))}

              {loading && (
                <div className="ai-thinking" role="status">
                  Miette is thinking...
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {error && (
              <p className="ai-error" role="alert">
                {error}
              </p>
            )}

            <form
              className="ai-input-form"
              onSubmit={sendMessage}
            >
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Write your message..."
                aria-label="Your message"
                disabled={loading}
              />

              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
              >
                <Send size={17} />
              </button>
            </form>

          </div>

          <nav
            className="ai-navigation"
            aria-label="Main navigation"
          >
            <Link to="/">HOME</Link>
            <Link to="/discover">DISCOVER</Link>
            <Link to="/favorites">FAVORITES</Link>
            <Link to="/ai" className="active">MIETTE AI</Link>
          </nav>

          <p className="magazine-page-number">08</p>

        </section>
      </div>
    </main>
  );
}

export default AI;