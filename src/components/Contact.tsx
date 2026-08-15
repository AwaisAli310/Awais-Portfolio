"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownLeft,
  Mail,
  Phone,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
  User,
  Pencil,
  Lock,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./BrandIcons";
import { profile } from "@/lib/data";
import { Reveal } from "./Reveal";
import { ContactImpactBand } from "./ContactImpactBand";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    hp_confirm: "", // honeypot — must stay empty; obscure name to dodge browser autofill
  });
  const [renderedAt] = useState(() => Date.now());

  function validate() {
    const errors: Record<string, string> = {};
    if (values.name.trim().length < 2) errors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 10) {
      errors.message = "Message should be at least 10 characters.";
    }
    return errors;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ts: renderedAt }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setValues({ name: "", email: "", subject: "", message: "", hp_confirm: "" });
    } catch {
      setErrorMsg("Network error — please check your connection and try again.");
      setStatus("error");
    }
  }

  const contactLinks = [
    { href: `mailto:${profile.email}`, icon: Mail, label: "Email", value: profile.email },
    { href: `tel:${profile.phone}`, icon: Phone, label: "Phone", value: profile.phone },
    { href: profile.whatsapp, icon: WhatsappIcon, label: "WhatsApp", value: "Chat on WhatsApp" },
    { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn", value: "malik-awais" },
    { href: profile.github, icon: GithubIcon, label: "GitHub", value: "AwaisAli310" },
  ];

  return (
    <>
      <section className="max-w-6xl mx-auto px-6 md:px-8 pt-36 md:pt-44 pb-16 md:pb-20 section-shell">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left column */}
          <div>
            <Reveal>
              <span className="mono-label text-[11px] text-text-dim flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Contact
              </span>
              <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-ink leading-[1.1]">
                Let&apos;s build something
                <br />
                <span className="text-accent">worth shipping.</span>
              </h1>
              <p className="text-text-muted mt-5 mb-10 max-w-md leading-relaxed">
                Open to junior developer roles, paid internships, and freelance work. Reach out
                directly or send a message below.
              </p>
            </Reveal>

            <Reveal delay={0.05} className="space-y-3">
              {contactLinks.map(({ href, icon: Icon, label, value }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -2 }}
                  className="group flex items-center justify-between rounded-2xl border border-border-soft bg-white px-5 py-4 hover:border-accent/40 transition-colors shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="shrink-0 w-11 h-11 rounded-xl bg-accent-soft flex items-center justify-center">
                      <Icon size={17} className="text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="mono-label text-[9.5px] text-text-dim">{label}</p>
                      <p className="text-sm font-semibold text-ink truncate">{value}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-text-dim group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  />
                </motion.a>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="mt-3">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d2b21] to-[#153f31] px-5 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                    <Send size={16} className="text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white text-sm font-semibold">Prefer a quick way?</p>
                    <p className="text-white/55 text-[13px] mt-0.5">
                      You can also reach out on any platform above.
                    </p>
                  </div>
                </div>
                <ArrowDownLeft size={16} className="text-white/30 shrink-0" />
              </div>
            </Reveal>
          </div>

          {/* Right column — form card */}
          <Reveal delay={0.1}>
            <div className="rounded-[28px] bg-white border border-border-soft shadow-[0_2px_10px_rgba(15,23,42,0.05)] p-6 md:p-9">
              <div className="flex items-center gap-4 mb-8">
                <div className="shrink-0 w-14 h-14 rounded-full bg-accent-soft flex items-center justify-center">
                  <Send size={22} className="text-accent" />
                </div>
                <div>
                  <h2 className="font-display text-lg md:text-xl font-semibold text-ink">
                    Send me a message
                  </h2>
                  <p className="text-text-muted text-sm mt-0.5">
                    I&apos;ll get back to you as soon as possible.
                  </p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="rounded-2xl border border-accent-dim/40 bg-accent-soft px-6 py-10 text-center"
                  >
                    <CheckCircle2 size={32} className="text-accent mx-auto mb-4" />
                    <p className="font-display text-lg font-semibold text-ink mb-1.5">
                      Message sent.
                    </p>
                    <p className="text-text-muted text-sm mb-6">
                      Thanks for reaching out — I&apos;ll get back to you soon.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="text-[13px] font-medium text-ink hover:text-accent transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* honeypot — hidden from real users. Name/attrs chosen to avoid browser
                        autofill (which targets common field names like "company" or "website") */}
                    <input
                      type="text"
                      name="hp_confirm"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={values.hp_confirm}
                      onChange={(e) => setValues((s) => ({ ...s, hp_confirm: e.target.value }))}
                      style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                    />

                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field
                        label="Name"
                        icon={User}
                        value={values.name}
                        onChange={(v) => setValues((s) => ({ ...s, name: v }))}
                        placeholder="Your name"
                        required
                        error={fieldErrors.name}
                      />
                      <Field
                        label="Email"
                        icon={Mail}
                        type="email"
                        value={values.email}
                        onChange={(v) => setValues((s) => ({ ...s, email: v }))}
                        placeholder="you@company.com"
                        required
                        error={fieldErrors.email}
                      />
                    </div>

                    <Field
                      label="Subject (optional)"
                      icon={MessageCircle}
                      value={values.subject}
                      onChange={(v) => setValues((s) => ({ ...s, subject: v }))}
                      placeholder="What's this about?"
                    />

                    <div>
                      <label className="mono-label text-[10px] text-text-dim block mb-2">
                        Message
                      </label>
                      <div className="relative">
                        <Pencil size={15} className="absolute left-4 top-3.5 text-text-dim pointer-events-none" />
                        <textarea
                          required
                          rows={5}
                          value={values.message}
                          onChange={(e) => setValues((s) => ({ ...s, message: e.target.value }))}
                          placeholder="Tell me about the role or project..."
                          className={`w-full rounded-xl bg-white border pl-11 pr-4 py-3 text-sm text-ink placeholder:text-text-dim focus:border-ink outline-none transition-colors resize-none ${
                            fieldErrors.message ? "border-red-300" : "border-border-soft"
                          }`}
                        />
                      </div>
                      {fieldErrors.message && (
                        <p className="text-xs text-red-500 mt-1.5">{fieldErrors.message}</p>
                      )}
                    </div>

                    {status === "error" && errorMsg && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
                      >
                        <AlertCircle size={15} className="text-red-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-red-600">{errorMsg}</p>
                      </motion.div>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === "loading"}
                      whileHover={status !== "loading" ? { scale: 1.01 } : undefined}
                      whileTap={status !== "loading" ? { scale: 0.99 } : undefined}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#183d30] text-white px-6 py-4 text-sm font-semibold hover:bg-[#123023] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === "loading" ? (
                        <>
                          Sending…
                          <Loader2 size={16} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send message
                        </>
                      )}
                    </motion.button>
                    <p className="flex items-center justify-center gap-1.5 text-xs text-text-dim">
                      <Lock size={12} />
                      Your information is safe with me. I respect your privacy.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactImpactBand />
    </>
  );
}

function Field({
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
  error,
}: {
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label className="mono-label text-[10px] text-text-dim block mb-2">{label}</label>
      <div className="relative">
        <Icon size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim pointer-events-none" />
        <input
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-xl bg-white border pl-11 pr-4 py-3.5 text-sm text-ink placeholder:text-text-dim focus:border-ink outline-none transition-colors ${
            error ? "border-red-300" : "border-border-soft"
          }`}
        />
      </div>
      {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
    </div>
  );
}
