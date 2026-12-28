
import { useEffect, useRef, useState } from "react";

import {
  X,
  ShieldCheck,
  Send,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import { getConciergeResponse } from "./conciergeLogic";

import {
  conciergeWelcome,
  suggestedQuestions,
} from "./conciergeData";

import "./AIConcierge.css";

function ConciergeMark() {
  return (
    <span className="ai-concierge-mark" aria-hidden="true">
      <span className="ai-concierge-mark-letter">E</span>
      <span className="ai-concierge-mark-orbit" />
      <span className="ai-concierge-mark-point" />
    </span>
  );
}

export default function AIConcierge({
  properties = [],
  visible = true,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: conciergeWelcome.message,
    },
  ]);

  // Remembers the last property discussed
  const [lastProperty, setLastProperty] = useState(null);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      setIsOpen(false);
      return;
    }

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isTyping, isOpen, visible]);

  useEffect(() => {
    if (!visible) return;

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [visible]);

  const sendMessage = (text = input) => {
    const question = text.trim();

    if (!question || isTyping || !visible) return;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: question,
      },
    ]);

    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      const normalizedQuestion = question.toLowerCase();

      // Check whether the visitor is asking a follow-up
      const isFollowUp =
        lastProperty &&
        /^(what about|and|its|it|that|this|tell me more|how about|does it|is it|what is its|what are its|how many|show me its)/i.test(
          normalizedQuestion
        );

      const contextualQuestion = isFollowUp
        ? `${lastProperty.name} ${question}`
        : question;

      // Generate the response
      const response = getConciergeResponse(
        contextualQuestion,
        properties
      );

      // Identify the property mentioned in this question
      const mentionedProperty = properties.find((property) => {
        const name = property.name.toLowerCase();
        const shortName = name.replace(/^the\s+/, "");

        return (
          normalizedQuestion.includes(name) ||
          normalizedQuestion.includes(shortName)
        );
      });

      if (mentionedProperty) {
        setLastProperty(mentionedProperty);
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: response,
        },
      ]);

      setIsTyping(false);
    }, 850);
  };

  if (!visible) return null;

  return (
    <div className="ai-concierge">

      {/* FLOATING ASSISTANT BUTTON */}

      {!isOpen && (
        <button
          className="ai-concierge-trigger"
          onClick={() => setIsOpen(true)}
          aria-label="Open ESTORIA AI Concierge"
          type="button"
        >
          <span className="ai-concierge-trigger-glow" />
          <span className="ai-concierge-trigger-ring" />

          <ConciergeMark />

          <span className="ai-concierge-online" />

          <span className="ai-concierge-tooltip">
            ESTORIA CONCIERGE
          </span>
        </button>
      )}

      {/* CHAT WINDOW */}

      {isOpen && (
        <div
          className="ai-concierge-window"
          role="dialog"
          aria-label="ESTORIA Personal Concierge"
        >

          {/* HEADER */}

          <div className="ai-concierge-header">
            <div className="ai-concierge-brand">
              <div className="ai-concierge-brand-icon">
                <ConciergeMark />
              </div>

              <div className="ai-concierge-brand-info">
                <h3>ESTORIA</h3>

                <span>
                  <span className="ai-concierge-status-dot" />
                  YOUR PERSONAL CONCIERGE
                </span>
              </div>
            </div>

            <button
              className="ai-concierge-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close concierge"
              type="button"
            >
              <X size={19} />
            </button>
          </div>

          {/* CHAT BODY */}

          <div
            className="ai-concierge-body ai-concierge-chat-body"
            aria-live="polite"
          >

            {/* WELCOME SCREEN */}

            {messages.length === 1 && (
              <div className="ai-concierge-welcome">
                <div className="ai-concierge-welcome-icon">
                  <ConciergeMark />
                </div>

                <span className="ai-concierge-eyebrow">
                  A MORE PERSONAL EXPERIENCE
                </span>

                <h2>
                  Welcome to
                  <br />
                  <span>ESTORIA.</span>
                </h2>

                <p>{conciergeWelcome.message}</p>

                <div className="ai-concierge-divider" />

                <div className="ai-concierge-capability">
                  <ShieldCheck size={17} />
                  <span>
                    Your property discovery, made simpler.
                  </span>
                </div>

                <div className="ai-concierge-property-count">
                  <span>EXPLORE OUR COLLECTION</span>

                  <strong>
                    {properties.length} EXCLUSIVE PROPERTIES
                  </strong>
                </div>

                <div className="ai-concierge-suggestions">
                  <span className="ai-concierge-suggestions-label">
                    YOU CAN ASK ME
                  </span>

                  {suggestedQuestions.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => sendMessage(item.question)}
                    >
                      {item.label}
                      <ArrowUpRight size={14} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* CONVERSATION MESSAGES */}

            <div className="ai-concierge-messages">
              {messages.length > 1 &&
                messages.slice(1).map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`ai-concierge-message ${
                      message.role === "user"
                        ? "user-message"
                        : "assistant-message"
                    }`}
                    style={{
                      animationDelay: `${Math.min(index, 5) * 45}ms`,
                    }}
                  >
                    {message.role === "assistant" && (
                      <span className="ai-message-label">
                        <span className="ai-message-label-dot" />
                        ESTORIA CONCIERGE
                      </span>
                    )}

                    <p>{message.text}</p>
                  </div>
                ))}

              {/* TYPING INDICATOR */}

              {isTyping && (
                <div className="ai-concierge-message assistant-message ai-concierge-typing-message">
                  <span className="ai-message-label">
                    <span className="ai-message-label-dot" />
                    ESTORIA CONCIERGE
                  </span>

                  <div className="ai-concierge-typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* INPUT AREA */}

          <div className="ai-concierge-input-area">
            <form
              className="ai-concierge-input-form"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask me about our properties..."
                aria-label="Ask ESTORIA Concierge"
                disabled={isTyping}
              />

              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
              >
                <Send size={17} />
              </button>
            </form>

            <span className="ai-concierge-input-note">
              ESTORIA PROPERTY ASSISTANCE
            </span>
          </div>

          {/* FOOTER */}

          <div className="ai-concierge-footer">
            <MessageCircle size={14} />

            <span>
              YOUR ESTORIA EXPERIENCE STARTS HERE
            </span>

            <span className="ai-concierge-footer-line" />
          </div>
        </div>
      )}
    </div>
  );
}
