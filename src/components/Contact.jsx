import { useState } from "react";

function Contact() {
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setFeedback("");

    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const data = await result.json().catch(() => ({}));

      if (!result.ok) {
        throw new Error(data.error || "Message could not be sent. Try again.");
      }

      form.reset();
      setStatus("success");
      setFeedback("Message sent successfully.");
    } catch (error) {
      setStatus("error");
      setFeedback(error.message || "Message could not be sent. Try again.");
    }
  }

  return (
    <section
      id="contact"
      className="relative flex min-h-[calc(100vh-5rem)] scroll-mt-20 items-center justify-center overflow-hidden"
    >
      <div className="my-container flex w-full max-w-150 flex-col items-center py-24">
        <h2 className="overflow-hidden pb-0.5 text-center font-display text-4xl sm:text-5xl">
          Contact
        </h2>

        <form
          className="mt-5 flex w-full flex-col gap-7 overflow-hidden"
          onSubmit={handleSubmit}
        >
          <input
            className="hidden"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />

          <label className="contact-field mt-2">
            <input
              name="fullName"
              type="text"
              autoComplete="name"
              minLength={2}
              maxLength={50}
              required
            />
            <span className="contact-label">Full name</span>
          </label>

          <label className="contact-field">
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={100}
              required
            />
            <span className="contact-label">Email</span>
          </label>

          <label className="contact-field contact-field-message">
            <textarea
              name="message"
              minLength={3}
              maxLength={500}
              required
            />
            <span className="contact-label">Message</span>
          </label>

          <button
            className="mt-2 w-full cursor-pointer rounded-[10px] border border-white/20 px-7 py-4 font-mono text-base leading-5 text-slate-100 outline-none transition-colors duration-300 hover:border-white focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send"}
          </button>

          <p className="min-h-5 text-center font-mono text-sm" aria-live="polite">
            {status === "success" && <span className="text-primary">{feedback}</span>}
            {status === "error" && <span className="text-red-400">{feedback}</span>}
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
