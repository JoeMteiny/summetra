// src/components/Contact/index.tsx
"use client";

import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "", // honeypot
  });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [serverMsg, setServerMsg] = useState("");

  // -------- quick-template helpers (for the right sidebar) --------
  const quickTemplate = `🎯 Project / Issue:
- What you’re trying to achieve (1–2 lines)

🧩 Context:
- Tech stack / environment
- What you already tried

🔗 Links / Files:
- Repo / page / screenshot links

⏱️ Timing:
- Desired window (e.g., this week / by 14 Apr)
`;

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(quickTemplate);
    } catch {
      // no-op fallback
    }
  };
  // ----------------------------------------------------------------

  const onChange =
    (key: "name" | "email" | "message") =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((f) => ({ ...f, [key]: e.target.value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
      };

  const validate = () => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!EMAIL_RE.test(form.email.trim()))
      next.email = "Please enter a valid email";
    if (!form.message.trim()) next.message = "Please enter a message";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMsg("");
    if (!validate()) return;

    try {
      setStatus("sending");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("err");
        setServerMsg(data?.error || "Something went wrong.");
        return;
      }
      setStatus("ok");
      setServerMsg("Thanks! We’ll get back to you shortly.");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch {
      setStatus("err");
      setServerMsg("Network error. Please try again.");
    }
  };

  const inputBase =
    "border-stroke w-full rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none";
  const errorText = "mt-1 text-xs text-red-400";

  return (
    <section id="contact" className="overflow-hidden py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          {/* LEFT: Ticket form */}
          <div className="w-full px-4 lg:w-7/12 xl:w-8/12">
            <div className="mb-12 rounded-xs bg-white px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px] lg:mb-5 lg:px-8 xl:p-[55px]">
              <h2 className="mb-3 text-2xl font-bold text-black dark:text-white sm:text-3xl lg:text-2xl xl:text-3xl">
                Need Help? Open a Ticket
              </h2>
              <p className="mb-8 text-base font-medium text-body-color">
                Our support team will get back to you ASAP via email.
              </p>

              {/* status banner */}
              {status !== "idle" && (
                <div
                  className={`mb-6 rounded-md border px-4 py-3 text-sm ${status === "ok"
                    ? "border-green-400/30 bg-green-500/10 text-green-200"
                    : status === "err"
                      ? "border-red-400/30 bg-red-500/10 text-red-200"
                      : "border-white/10 bg-white/5 text-white/80"
                    }`}
                >
                  {serverMsg || (status === "sending" ? "Sending…" : "")}
                </div>
              )}

              <form onSubmit={onSubmit} noValidate>
                {/* honeypot (hidden) */}
                <input
                  type="text"
                  name="company"
                  autoComplete="off"
                  tabIndex={-1}
                  value={form.company}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, company: e.target.value }))
                  }
                  className="hidden"
                />

                <div className="-mx-4 flex flex-wrap">
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-6">
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Enter your name"
                        className={inputBase}
                        value={form.name}
                        onChange={onChange("name")}
                      />
                      {errors.name && (
                        <div className={errorText}>{errors.name}</div>
                      )}
                    </div>
                  </div>

                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-6">
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        className={inputBase}
                        value={form.email}
                        onChange={onChange("email")}
                      />
                      {errors.email && (
                        <div className={errorText}>{errors.email}</div>
                      )}
                    </div>
                  </div>

                  <div className="w-full px-4">
                    <div className="mb-6">
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Enter your Message"
                        className={`${inputBase} resize-none`}
                        value={form.message}
                        onChange={onChange("message")}
                      />
                      {errors.message && (
                        <div className={errorText}>{errors.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="w-full px-4">
                    <button
                      disabled={status === "sending"}
                      className="rounded-xs bg-primary px-9 py-4 text-base font-medium text-white shadow-submit duration-300 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending…" : "Submit Ticket"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT: Contact details sidebar (creative helper) */}
          <div className="w-full px-4 lg:w-5/12 xl:w-4/12">
            <aside className="rounded-xs border border-white/10 bg-white/5 p-6 sm:p-8">
              <h3 className="mb-3 text-lg font-semibold text-white">
                Contact Details
              </h3>

              <p className="text-sm text-body-color">
                Prefer email? We usually reply in <strong>24–48 hours</strong>.
              </p>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-primary/80" />
                  <a
                    href="mailto:summetra.lb@gmail.com"
                    className="hover:underline"
                  >
                    summetra.lb@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-primary/80" />
                  <span>Beirut · Remote friendly</span>
                </div>
              </div>

              {/* Creative helper */}
              <div className="mt-6 rounded-md border border-white/10 p-4">
                <div className="text-sm font-medium text-white">
                  Speed up our reply
                </div>
                <p className="mt-2 text-sm text-body-color">
                  Drop these four nuggets—we’ll get you an accurate answer faster:
                </p>

                <ul className="mt-3 space-y-1.5 text-sm text-body-color">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5">🎯</span>
                    <span>
                      <strong>Goal:</strong> what you want to achieve (1–2 lines).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5">🧩</span>
                    <span>
                      <strong>Context:</strong> stack, constraints, what you already tried.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5">🔗</span>
                    <span>
                      <strong>Links:</strong> repo/page, screenshots, error snippets.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5">⏱️</span>
                    <span>
                      <strong>Timing:</strong> ideal window or deadline.
                    </span>
                  </li>
                </ul>

                <details className="mt-4 rounded-xs border border-white/10 bg-white/5 p-3 open:bg-white/10">
                  <summary className="cursor-pointer text-sm font-medium text-white">
                    Quick template (click to copy)
                  </summary>
                  <div className="relative mt-2">
                    <pre className="max-h-56 overflow-auto rounded-xs bg-black/30 p-3 text-xs leading-relaxed text-white/90">
                      {quickTemplate}
                    </pre>
                    <button
                      type="button"
                      onClick={copyTemplate}
                      className="absolute right-3 top-3 rounded-xs bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary/90"
                    >
                      Copy
                    </button>
                  </div>
                </details>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
