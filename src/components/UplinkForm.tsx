"use client";

import { useState } from "react";
import { fill } from "@/lib/content/text";
import { SITE } from "@/lib/site";
import ui from "@/content/ui.json";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "your-project.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "your-project",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "your-project.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:123456789:web:abcdef",
};

const hasBackend = firebaseConfig.apiKey !== "YOUR_API_KEY";

/** Saves a message to Firestore. Firebase loads on first use, so it stays out of the page's initial JavaScript. */
let saveContact: Promise<(data: Record<string, string>) => Promise<unknown>> | null = null;
function loadSaveContact() {
  saveContact ??= Promise.all([import("firebase/app"), import("firebase/firestore")]).then(([{ getApps, initializeApp }, fs]) => {
    const db = fs.getFirestore(getApps()[0] ?? initializeApp(firebaseConfig));
    return (data: Record<string, string>) => fs.addDoc(fs.collection(db, "contacts"), data);
  });
  saveContact.catch(() => { saveContact = null; });
  return saveContact;
}

const T = ui.contactForm;
const SUBJECTS = T.subjects;

export default function UplinkForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [statusColor, setStatusColor] = useState("var(--on-surface-variant)");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSending(true);
    setStatusColor("var(--on-surface-variant)");
    setFailed(false);
    setStatus(T.sending);

    try {
      if (!hasBackend) {
        // No form backend configured for this build: hand the message to the visitor's email app instead.
        const topic = SUBJECTS.find((s) => s.value === subject)?.label ?? T.defaultTopic;
        const body = fill(T.mailBody, { message, name, email });
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(fill(T.mailSubject, { topic }))}&body=${encodeURIComponent(body)}`;
        setStatusColor("var(--secondary)");
        setStatus(fill(T.mailFallback, { email: SITE.email }));
        return;
      }

      const save = await loadSaveContact();
      await save({
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString(),
      });

      setStatusColor("var(--secondary)");
      setStatus(T.sent);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      // The confirmation stays until the visitor starts another message, so a
      // glance away never leaves an empty form that invites a resend.
    } catch (error: unknown) {
      // Raw backend errors go to the console only; visitors get a recovery path.
      console.error("Message send error:", error);
      setStatusColor("var(--on-error-container)");
      setFailed(true);
      setStatus(fill(T.failed, { email: SITE.email }));
    } finally {
      setIsSending(false);
    }
  };

  const buttonLabel = isSending ? T.sending : failed ? T.retry : T.send;

  return (
    <form id="uplink-form" onSubmit={handleSubmit} onFocus={() => { if (hasBackend) void loadSaveContact(); }} onInput={() => { if (status && !isSending && !failed) setStatus(""); }} className="flex-col gap-12 mt-12" style={{ maxWidth: "80%" }}>

      <div>
        <label htmlFor="contact-name" className="label-sm" style={{ display: "block", marginBottom: "0.5rem" }}>
          {T.fields.name.label}
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          type="text"
          placeholder={T.fields.name.placeholder}
          required
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={isSending}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="label-sm" style={{ display: "block", marginBottom: "0.5rem" }}>
          {T.fields.email.label}
        </label>
        <input
          id="contact-email"
          name="email"
          autoComplete="email"
          inputMode="email"
          type="email"
          placeholder={T.fields.email.placeholder}
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={isSending}
        />
      </div>

      <div>
        <label htmlFor="contact-topic" className="label-sm" style={{ display: "block", marginBottom: "0.5rem" }}>
          {T.fields.subject.label}
        </label>
        <select
          id="contact-topic"
          name="topic"
          required
          value={subject}
          onChange={e => setSubject(e.target.value)}
          disabled={isSending}
        >
          {SUBJECTS.map(s => (
            <option key={s.value} value={s.value} disabled={s.value === ""}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="label-sm" style={{ display: "block", marginBottom: "0.5rem" }}>
          {T.fields.message.label}
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder={T.fields.message.placeholder}
          required
          rows={4}
          value={message}
          onChange={e => setMessage(e.target.value)}
          disabled={isSending}
        />
      </div>

      <div>
        <button
          id="uplink-submit"
          type="submit"
          className="btn-primary label-md"
          disabled={isSending}
        >
          {buttonLabel}
        </button>
        {status && (
          <p id="uplink-status" className="label-sm mt-8" style={{ color: statusColor, display: "block", textTransform: "none", letterSpacing: 0 }} role="status" aria-live="polite">
            {status}
          </p>
        )}
      </div>
    </form>
  );
}
