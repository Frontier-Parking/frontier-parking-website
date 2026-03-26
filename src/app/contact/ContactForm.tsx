"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <FadeIn>
        <div className="bg-green-50 rounded-2xl border border-green-200/50 p-10 text-center">
          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <svg className="w-7 h-7 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-charcoal mb-2">Message sent</h3>
          <p className="text-gray-500 text-sm">We&apos;ll get back to you as soon as possible.</p>
        </div>
      </FadeIn>
    );
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-cream/50 text-charcoal placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition text-sm";

  return (
    <FadeIn>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-border/60 p-8 md:p-10">
        <h2 className="text-xl font-semibold text-charcoal mb-8">Send a message</h2>
        <div className="space-y-5">
          <div>
            <label htmlFor="contact-name" className="block text-[13px] font-medium text-charcoal mb-2">Name</label>
            <input type="text" id="contact-name" name="name" required className={inputClass} placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-[13px] font-medium text-charcoal mb-2">Email</label>
            <input type="email" id="contact-email" name="email" required className={inputClass} placeholder="you@email.com" />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-[13px] font-medium text-charcoal mb-2">Message</label>
            <textarea
              id="contact-message" name="message" required rows={5}
              className={`${inputClass} resize-none`}
              placeholder="How can we help?"
            />
          </div>
          <Button type="submit" className="w-full">Send Message</Button>
        </div>
      </form>
    </FadeIn>
  );
}
