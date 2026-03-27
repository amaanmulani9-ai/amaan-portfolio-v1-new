import { FormEvent, useState } from "react";

interface ContactFormProps {
  email: string;
}

type FormStatus =
  | { type: "idle"; message: string }
  | { type: "loading"; message: string }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm({ email }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: "Direct email fallback stays available even without form setup."
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const formId = import.meta.env.VITE_FORMSPREE_FORM_ID;

    if (!formId) {
      const mailtoUrl =
        `mailto:${email}` +
        `?subject=${encodeURIComponent(subject || "Portfolio inquiry")}` +
        `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\n${message}`)}`;

      window.location.href = mailtoUrl;
      setStatus({
        type: "success",
        message:
          "Opening your mail app. If nothing appears, use the direct email details instead."
      });
      return;
    }

    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Message sent successfully. Amaan will get back to you soon."
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "The form could not be sent right now. Please use the direct email or phone details."
      });
    }
  }

  return (
    <form className="contact-form-panel" data-reveal onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span className="field-label">Your name</span>
          <input className="field-input" name="name" required type="text" />
        </label>

        <label className="form-field">
          <span className="field-label">Email address</span>
          <input className="field-input" name="email" required type="email" />
        </label>
      </div>

      <label className="form-field">
        <span className="field-label">What's it about?</span>
        <input className="field-input" name="subject" required type="text" />
      </label>

      <label className="form-field">
        <span className="field-label">Tell me more...</span>
        <textarea className="field-input field-textarea" name="message" required />
      </label>

      <div className="form-footer">
        <button className="button button-primary form-submit" data-cursor type="submit">
          {status.type === "loading" ? "Sending..." : "Send it"}
        </button>
        <p className={`form-status status-${status.type}`}>{status.message}</p>
      </div>
    </form>
  );
}
