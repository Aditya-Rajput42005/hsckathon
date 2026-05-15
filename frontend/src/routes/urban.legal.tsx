import { createFileRoute } from "@tanstack/react-router";
import { Scale, Send, MessageCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/urban/legal")({
  component: LegalPage,
});

const FAQS = [
  { q: "How to file an FIR online?", a: "Visit your state police portal, select 'e-FIR' and submit details with ID proof." },
  { q: "What is consumer court process?", a: "File a complaint at the District Consumer Forum within 2 years of the dispute." },
  { q: "Can I get free legal aid?", a: "Yes — National Legal Services Authority (NALSA) provides free aid based on income criteria." },
];

function LegalPage() {
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hi! Ask me a basic legal question." }]);
  const [input, setInput] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMsgs((m) => [
      ...m,
      { from: "user", text: input },
      { from: "bot", text: "This is a general guidance reply. For your specific situation, please consult a lawyer." },
    ]);
    setInput("");
  };

  return (
    <div className="space-y-6">
      <div className="glass-card flex items-center gap-4 p-6">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/15 text-primary glow">
          <Scale className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Legal Advice</h1>
          <p className="text-sm text-muted-foreground">FAQs, chatbot guidance, and lawyer connect.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Common questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="glass-card group p-4">
                <summary className="cursor-pointer text-sm font-medium">{f.q}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="glass-card mt-6 p-5">
            <h3 className="text-sm font-semibold">File a complaint</h3>
            <p className="mt-1 text-xs text-muted-foreground">Quick draft — submitted to your local cell.</p>
            <textarea
              rows={3}
              placeholder="Briefly describe your issue..."
              className="mt-3 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm outline-none focus:border-primary"
            />
            <button className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground glow">
              <Send className="h-3.5 w-3.5" /> Submit complaint
            </button>
          </div>
        </section>

        <aside className="glass-card flex h-[520px] flex-col p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <MessageCircle className="h-4 w-4 text-primary" /> Legal chatbot
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto pr-1">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                  m.from === "user"
                    ? "ml-auto bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={send} className="mt-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 rounded-lg border border-border bg-input px-3 py-2 text-sm outline-none focus:border-primary"
            />
            <button className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
