"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "",
    message: "",
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Contact submission failed.");
      }

      setStatus("success");
      setFormData({ name: "", email: "", type: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
      <p className="text-white/70 italic">
        Interested in working together? Send a short note and I will get back to you.
      </p>

      <label className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-[0.12em] text-white/55">Name</span>
        <input
          required
          value={formData.name}
          onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
          className="border-b border-white/30 bg-transparent py-2 outline-none transition-colors focus:border-white/70"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-[0.12em] text-white/55">Email</span>
        <input
          required
          type="email"
          value={formData.email}
          onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
          className="border-b border-white/30 bg-transparent py-2 outline-none transition-colors focus:border-white/70"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-[0.12em] text-white/55">Type of work</span>
        <input
          value={formData.type}
          onChange={(e) => setFormData((p) => ({ ...p, type: e.target.value }))}
          placeholder="Product design, brand, marketing..."
          className="border-b border-white/30 bg-transparent py-2 outline-none transition-colors placeholder:text-white/35 focus:border-white/70"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-[0.12em] text-white/55">Message</span>
        <textarea
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
          className="border-b border-white/30 bg-transparent py-2 outline-none transition-colors focus:border-white/70"
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 w-fit border border-white/35 px-6 py-2 text-sm uppercase tracking-[0.12em] text-white/85 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" ? "Sending..." : "Send"}
      </button>

      {status === "success" ? (
        <p className="text-sm italic text-white/70">Thank you. I will be in touch soon.</p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm italic text-red-100">Something went wrong. Please email me directly.</p>
      ) : null}
    </form>
  );
}
