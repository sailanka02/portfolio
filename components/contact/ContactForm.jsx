"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";

const WEB3FORMS_KEY = "989ad6db-7c7f-4619-b285-30821b7ffdfd";
const topics = ["Full-time role", "Internship", "Freelance project", "Collaboration", "Just saying hi"];
const ease = [0.16, 1, 0.3, 1];

function Field({ label, name, type = "text", textarea, ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className="group relative block border-b border-line pt-6 pb-3 transition-colors focus-within:border-accent">
      <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase transition-colors group-focus-within:text-accent">
        {label}
      </span>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? 4 : undefined}
        className="mt-2 block w-full resize-none bg-transparent text-xl outline-none placeholder:text-muted/40 xl:text-2xl"
        {...props}
      />
    </label>
  );
}

export default function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio: ${topic}`,
          name: data.get("name"),
          email: data.get("email"),
          topic,
          message: data.get("message"),
          botcheck: data.get("botcheck"),
        }),
      });
      const result = await response.json();
      if (result.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again or email me directly.");
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-col items-start gap-6 py-10"
          role="status"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-3xl text-primary">
            <FiCheck />
          </span>
          <p className="font-display text-4xl font-bold tracking-tight xl:text-5xl">
            Message sent.
          </p>
          <p className="text-lg text-muted">Thanks for reaching out. I'll get back to you soon.</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm text-muted underline underline-offset-4 hover:text-ink"
          >
            Send another
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.6, ease }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          {/* honeypot for bots */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

          <fieldset>
            <legend className="mb-4 font-mono text-xs tracking-[0.2em] text-muted uppercase">
              What's this about?
            </legend>
            <div className="flex flex-wrap gap-2">
              {topics.map((t) => (
                <label key={t} className="cursor-pointer">
                  <input
                    type="radio"
                    name="topic"
                    value={t}
                    checked={topic === t}
                    onChange={() => setTopic(t)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "inline-block rounded-full border px-4 py-2 text-sm transition-all duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
                      topic === t
                        ? "border-accent bg-accent text-primary"
                        : "border-line text-muted hover:border-ink/40 hover:text-ink"
                    )}
                  >
                    {t}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-x-8 md:grid-cols-2">
            <Field label="Your name" name="name" autoComplete="name" required placeholder="Jane Doe" />
            <Field label="Email" name="email" type="email" autoComplete="email" required placeholder="jane@company.com" />
          </div>
          <Field label="Message" name="message" textarea required placeholder="Tell me a bit about it..." />

          <div className="mt-6 flex flex-wrap items-center gap-6">
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex items-center gap-3 rounded-full bg-linear-to-r from-accent via-accent-2 to-accent-3 px-8 py-4 font-semibold text-primary shadow-[0_10px_40px_-10px_color-mix(in_oklab,var(--color-accent-2)_70%,transparent)] transition-opacity disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
            <p aria-live="polite" className="text-sm text-accent-3">
              {status === "error" ? error : ""}
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
