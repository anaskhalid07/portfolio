"use client";

import { useState, type FormEvent } from "react";
import { Mail, Link2, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";
import Spotlight from "./Spotlight";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "your site"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${email ? ` (${email})` : ""}`
    );
    window.location.href = `mailto:anaskhalid.bwp@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pt-14 pb-24 sm:px-10 sm:pb-28">
      <Reveal>
        <Spotlight className="glass overflow-hidden rounded-3xl px-6 py-14 sm:px-16 sm:py-16">
          <div className="mx-auto max-w-xl text-center">
            <p className="eyebrow mb-3 text-center">let&apos;s work together</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Have a backend problem worth solving?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted">
              Open to internships, collaborations, and interesting database
              problems.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-lg flex-col gap-4 text-left"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="focus-ring glass-tight rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted outline-none"
              />
              <input
                type="email"
                placeholder="Your email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="focus-ring glass-tight rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted outline-none"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="What are you working on?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="focus-ring glass-tight resize-none rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted outline-none"
            />
            <button
              type="submit"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-base transition-transform hover:scale-[1.02] active:scale-95"
            >
              <Send className="h-4 w-4" />
              Send message
            </button>
            {sent && (
              <p className="text-center text-xs text-muted">
                Opening your email client with this message filled in.
              </p>
            )}
          </form>

          <div className="mx-auto mt-10 flex max-w-lg flex-wrap items-center justify-center gap-3 border-t border-line pt-8">
            <a
              href="mailto:anaskhalid.bwp@gmail.com"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-blue-soft/50"
            >
              <Mail className="h-4 w-4" />
              anaskhalid.bwp@gmail.com
            </a>
            <a
              href="tel:+923186398911"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-blue-soft/50"
            >
              <Phone className="h-4 w-4" />
              +92 318 6398911
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-blue-soft/50"
            >
              <Link2 className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </Spotlight>
      </Reveal>

      <p className="mt-10 text-center text-xs text-muted">
        © {new Date().getFullYear()} Anas Khalid. Built with Next.js & Tailwind.
      </p>
    </section>
  );
}
