import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { toast } from "sonner";
import { FiArrowUpRight, FiCheckCircle, FiLoader } from "react-icons/fi";
import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
const FALLBACK_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  subject: z.string().trim().min(2, "Add a short subject").max(140),
  message: z.string().trim().min(10, "Message is too short").max(4000),
  website: z.string().max(0).optional(), // honeypot
});

type Status = "idle" | "loading" | "success" | "error";
const RATE_KEY = "elbanna_contact_last_sent";
const RATE_LIMIT_MS = 60_000;

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [openedAt] = useState(() => Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    setErrors({});

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };

    // Spam: submitted too fast (< 2s)
    if (Date.now() - openedAt < 2000) {
      toast.error("That was a little too quick — please try again.");
      return;
    }

    // Honeypot
    if (payload.website) {
      toast.success("Message sent!"); // pretend success to bots
      formRef.current?.reset();
      return;
    }

    // Rate limit
    try {
      const last = Number(localStorage.getItem(RATE_KEY) ?? 0);
      if (Date.now() - last < RATE_LIMIT_MS) {
        const wait = Math.ceil((RATE_LIMIT_MS - (Date.now() - last)) / 1000);
        toast.error(`Please wait ${wait}s before sending another message.`);
        return;
      }
    } catch {}

    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { fieldErrors[i.path[0] as string] = i.message; });
      setErrors(fieldErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setStatus("loading");
    const toastId = toast.loading("Sending your message…");

    try {
      let ok = false;

      if (SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY) {
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            from_name: parsed.data.name,
            from_email: parsed.data.email,
            subject: parsed.data.subject,
            message: parsed.data.message,
            reply_to: parsed.data.email,
            to_email: "contact.elbana@gmail.com",
          },
          { publicKey: PUBLIC_KEY },
        );
        ok = true;
      } else if (WEB3FORMS_KEY) {
        const res = await fetch(FALLBACK_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: parsed.data.name,
            email: parsed.data.email,
            subject: parsed.data.subject,
            message: parsed.data.message,
            from_name: "elbanna.dev contact form",
          }),
        });
        ok = res.ok;
      } else {
        throw new Error("Email service not configured. Add your EmailJS keys to enable sending.");
      }

      if (!ok) throw new Error("Email service returned an error");

      try { localStorage.setItem(RATE_KEY, String(Date.now())); } catch {}
      setStatus("success");
      toast.success("Message sent — I'll get back to you soon!", { id: toastId });
      formRef.current?.reset();
      setTimeout(() => setStatus("idle"), 4500);
    } catch (err) {
      console.error(err);
      setStatus("error");
      const msg = err instanceof Error ? err.message : "Something went wrong";
      toast.error(msg, { id: toastId, description: "You can also email contact.elbana@gmail.com directly." });
      setTimeout(() => setStatus("idle"), 4000);
    }
  }

  const fieldCls = (k: string) =>
    `w-full rounded-xl bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] px-4 py-3 text-sm ring-1 outline-none transition focus:ring-brand-blue ${
      errors[k] ? "ring-red-500/70" : "ring-[var(--hairline)]"
    }`;

  return (
    <motion.form
      ref={formRef}
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      noValidate
      className="relative rounded-3xl glass-strong p-6 shadow-soft sm:p-8"
    >
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off"
        className="absolute left-[-9999px] top-auto h-0 w-0 opacity-0" aria-hidden="true" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Name</span>
          <input name="name" required maxLength={80} className={fieldCls("name")} placeholder="Your name" disabled={status === "loading"} />
          {errors.name && <span className="mt-1 block text-xs text-red-500">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</span>
          <input name="email" type="email" required maxLength={160} className={fieldCls("email")} placeholder="you@company.com" disabled={status === "loading"} />
          {errors.email && <span className="mt-1 block text-xs text-red-500">{errors.email}</span>}
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Subject</span>
        <input name="subject" required maxLength={140} className={fieldCls("subject")} placeholder="Backend role at..." disabled={status === "loading"} />
        {errors.subject && <span className="mt-1 block text-xs text-red-500">{errors.subject}</span>}
      </label>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Message</span>
        <textarea name="message" rows={5} required maxLength={4000} className={`${fieldCls("message")} resize-none`} placeholder="Tell me about your project or role..." disabled={status === "loading"} />
        {errors.message && <span className="mt-1 block text-xs text-red-500">{errors.message}</span>}
      </label>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <motion.button
          whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={status === "loading" || status === "success"}
          className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_var(--brand-blue)] transition disabled:opacity-70"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "loading" ? (
              <motion.span key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                <FiLoader className="animate-spin" /> Sending…
              </motion.span>
            ) : status === "success" ? (
              <motion.span key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                <FiCheckCircle /> Sent!
              </motion.span>
            ) : (
              <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                Send Message <FiArrowUpRight />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
        <span className="text-xs text-muted-foreground">Protected by validation, honeypot & rate-limit.</span>
      </div>

      {!SERVICE_ID && !WEB3FORMS_KEY && (
        <p className="mt-4 rounded-xl bg-amber-500/10 px-3 py-2 text-xs text-amber-600 ring-1 ring-amber-500/30 dark:text-amber-300">
          Heads up — add your EmailJS keys (<code>VITE_EMAILJS_SERVICE_ID</code>, <code>VITE_EMAILJS_TEMPLATE_ID</code>, <code>VITE_EMAILJS_PUBLIC_KEY</code>) to enable delivery. Form is fully functional otherwise.
        </p>
      )}
    </motion.form>
  );
}
