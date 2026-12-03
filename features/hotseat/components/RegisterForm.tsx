"use client";

import { useState } from "react";

/**
 * Hot Seat registration. Posts to /api/hotseat, which forwards to the
 * GoHighLevel webhook on the server (the webhook URL never reaches the
 * browser).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PROBLEM_MAX = 600;

type Status = "idle" | "sending" | "success" | "error";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const errors = {
    name: name.trim() ? "" : "Please add your name.",
    email: EMAIL_RE.test(email.trim()) ? "" : "That email doesn't look right.",
  };
  const firstError = errors.name || errors.email;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (firstError || status === "sending") return;

    setStatus("sending");
    try {
      const res = await fetch("/api/hotseat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          problem: problem.trim(),
          website,
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const field = (invalid: boolean) =>
    `w-full font-inter text-base p-4 border-2 bg-black/40 text-white placeholder:text-supporting outline-none transition-colors ${
      touched && invalid
        ? "border-neon/70"
        : "border-white/15 focus:border-neon"
    }`;

  if (status === "success") {
    return (
      <div
        className="bg-card-bg border-l-4 border-neon p-6 lg:p-8"
        role="status"
      >
        <p className="font-space font-bold text-2xl text-white mb-3">
          You&apos;re in.
        </p>
        <p className="font-inter text-base lg:text-lg text-supporting leading-[1.6]">
          Your seat is registered. Watch your inbox for the details.
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative bg-card-bg border-l-4 border-neon p-6 lg:p-8 space-y-4"
    >
      <div>
        <label htmlFor="hs-name" className="sr-only">
          Name (required)
        </label>
        <input
          id="hs-name"
          name="name"
          type="text"
          autoComplete="name"
          aria-required="true"
          aria-invalid={touched && !!errors.name}
          placeholder="Name *"
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={field(!!errors.name)}
        />
      </div>

      <div>
        <label htmlFor="hs-email" className="sr-only">
          Email (required)
        </label>
        <input
          id="hs-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-required="true"
          aria-invalid={touched && !!errors.email}
          placeholder="Email *"
          maxLength={160}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={field(!!errors.email)}
        />
      </div>

      <div>
        <label
          htmlFor="hs-problem"
          className="block font-inter text-sm text-supporting mb-2"
        >
          Your biggest problem in one sentence + the number that hurts
          (optional)
        </label>
        <textarea
          id="hs-problem"
          name="problem"
          rows={3}
          maxLength={PROBLEM_MAX}
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          className={`${field(false)} resize-y`}
        />
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-0 w-px h-px overflow-hidden"
      >
        <label htmlFor="hs-website">Website</label>
        <input
          id="hs-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <p className="font-inter text-sm text-supporting">
        <span className="text-neon">*</span> Required
      </p>

      {touched && firstError && (
        <p className="font-inter text-sm text-neon" role="alert">
          {firstError}
        </p>
      )}

      {status === "error" && (
        <p className="font-inter text-sm text-neon" role="alert">
          Something went wrong and your registration was not sent. Please try
          again.
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className={`w-full sm:w-auto bg-neon text-black font-space font-bold px-8 py-5 text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon active:scale-[0.98] transition-[background-color,transform] ${
          sending ? "opacity-60 cursor-wait" : "hover:bg-white"
        }`}
      >
        {sending ? "SENDING..." : "Get My Problem Solved Live"}
      </button>
    </form>
  );
}
