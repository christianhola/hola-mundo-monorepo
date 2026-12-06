"use client";

import { useState, useRef, useMemo } from "react";
import { Sparkles, Send } from "lucide-react";
// ui
import { Button, Badge } from "@plane/ui";
// helpers
import { cn } from "@/helpers/common.helper";

// Sample data for the visual scaffold (frontend-only; to be wired to real data later)
const SAMPLE_MODELS = ["Hola Mundo AI", "GPT-4", "Claude 3.5"];
const SAMPLE_MODES = ["Chat", "Search", "Create"];
const SAMPLE_CONNECTIONS = [
  { id: "github", name: "GitHub", handle: "@GitHub" },
  { id: "slack", name: "Slack", handle: "@Slack" },
  { id: "jira", name: "Jira", handle: "@Jira" },
  { id: "notion", name: "Notion", handle: "@Notion" },
];

export const AIChatBox = () => {
  const [input, setInput] = useState("");
  const [model, setModel] = useState(SAMPLE_MODELS[0]);
  const [mode, setMode] = useState(SAMPLE_MODES[0]);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const filteredConnections = useMemo(() => {
    const q = mentionQuery.toLowerCase();
    if (!q) return SAMPLE_CONNECTIONS;
    return SAMPLE_CONNECTIONS.filter((c) => c.name.toLowerCase().includes(q));
  }, [mentionQuery]);

  const handleChange = (value: string) => {
    setInput(value);
    // detect trailing @mention
    const match = value.match(/@(\w*)$/);
    if (match) {
      setShowMentions(true);
      setMentionQuery(match[1]);
    } else {
      setShowMentions(false);
      setMentionQuery("");
    }
  };

  const insertMention = (handle: string) => {
    setInput((prev) => prev.replace(/@\w*$/, handle + " "));
    setShowMentions(false);
    setMentionQuery("");
    textareaRef.current?.focus();
  };

  return (
    <div className="w-full rounded-lg border border-custom-border-200 bg-custom-background-100 p-4 shadow-custom-shadow-xs">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-custom-primary-100" />
          <span className="text-sm font-semibold text-custom-text-100">Ask Hola Mundo AI</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="rounded-md border border-custom-border-200 bg-custom-background-100 px-2 py-1 text-xs text-custom-text-200 outline-none"
          >
            {SAMPLE_MODELS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-2">
        {SAMPLE_MODES.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-all",
              mode === m
                ? "bg-custom-primary-100 text-white"
                : "bg-custom-background-80 text-custom-text-200 hover:bg-custom-background-90"
            )}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="relative">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Ask anything, or type @ to mention a connection..."
          rows={3}
          className="w-full resize-none rounded-md border border-custom-border-200 bg-custom-background-100 px-3 py-2 text-sm text-custom-text-100 placeholder:text-custom-text-400 outline-none focus:border-custom-primary-100"
        />

        {showMentions && filteredConnections.length > 0 && (
          <div className="absolute bottom-full left-0 mb-1 w-64 rounded-md border border-custom-border-200 bg-custom-background-100 p-1 shadow-custom-shadow-sm">
            <div className="px-2 py-1 text-[10px] font-semibold uppercase text-custom-text-400">Connections</div>
            {filteredConnections.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => insertMention(c.handle)}
                className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-custom-text-200 hover:bg-custom-background-80"
              >
                <Badge variant="accent-primary" size="sm">
                  {c.handle}
                </Badge>
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-custom-text-400">Press Enter to send</span>
        <Button variant="primary" size="sm" appendIcon={<Send className="h-3 w-3" />}>
          Send
        </Button>
      </div>
    </div>
  );
};
